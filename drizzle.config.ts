import { defineConfig } from "drizzle-kit";

// `npm run db:generate` compares the schema with drizzle/ and writes a new migration.
// The app applies migrations itself when it connects.
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
});
