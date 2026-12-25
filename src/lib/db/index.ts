import { mkdirSync } from "node:fs";
import path from "node:path";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

// With DATABASE_URL set, connects to that Postgres server. Without it, in
// development only, runs Postgres inside the app (PGlite) and keeps the data in
// data/pglite, so nobody has to install a database to work on the site.
// PGlite allows one process at a time: stop `npm run dev` before opening
// data/pglite with anything else.

// Both drivers share the same query builder, so the rest of the app uses one type.
export type Db = NodePgDatabase<typeof schema>;

const migrationsFolder = path.join(process.cwd(), "drizzle");

async function connect(): Promise<Db> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { Pool } = await import("pg");
    const { drizzle } = await import("drizzle-orm/node-postgres");
    const { migrate } = await import("drizzle-orm/node-postgres/migrator");
    const db = drizzle(new Pool({ connectionString: url }), { schema });
    await migrate(db, { migrationsFolder });
    return db;
  }

  // On a real server, a local data folder could be wiped on the next deploy.
  if (process.env.NODE_ENV !== "development") {
    throw new Error("DATABASE_URL is not set. The built-in database only runs under `npm run dev`.");
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");
  const dataDir = path.join(process.cwd(), "data", "pglite");
  mkdirSync(dataDir, { recursive: true });
  const db = drizzle(new PGlite(dataDir), { schema });
  await migrate(db, { migrationsFolder });
  return db as unknown as Db;
}

// One connection per server process, kept across hot reloads in development.
// Created on first use, so building the site never opens the database.
const cache = globalThis as unknown as { tamDb?: Promise<Db> };

export function getDb(): Promise<Db> {
  cache.tamDb ??= connect().catch((error) => {
    cache.tamDb = undefined; // retry on the next request
    throw error;
  });
  return cache.tamDb;
}

export { schema };
