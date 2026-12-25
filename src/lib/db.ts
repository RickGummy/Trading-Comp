// Local SQLite store using Node's built-in driver. Fine for dev and a single
// server; swap for Postgres (e.g. Supabase/Neon) before deploying serverless.
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";

export type Application = {
  googleId: string;
  email: string;
  name: string;
  school: string;
  year: string;
  major: string;
  experience: string;
  why: string;
  puzzle: string;
  resume: string | null;
};

function open() {
  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(path.join(dir, "tam.db"));
  db.exec(`
    CREATE TABLE IF NOT EXISTS applications (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      google_id   TEXT NOT NULL UNIQUE,
      email       TEXT NOT NULL UNIQUE,
      name        TEXT NOT NULL,
      school      TEXT NOT NULL,
      year        TEXT NOT NULL,
      major       TEXT NOT NULL,
      experience  TEXT NOT NULL,
      why         TEXT NOT NULL,
      puzzle      TEXT NOT NULL,
      resume      TEXT,
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  return db;
}

// Reuse one connection across hot reloads in dev.
const g = globalThis as unknown as { tamDb?: DatabaseSync };
const db = (g.tamDb ??= open());

export function hasApplied(googleId: string, email: string): boolean {
  const row = db
    .prepare("SELECT 1 FROM applications WHERE google_id = ? OR email = ? LIMIT 1")
    .get(googleId, email);
  return Boolean(row);
}

/** Inserts the application. Returns false if this account already applied. */
export function createApplication(a: Application): boolean {
  try {
    db.prepare(
      `INSERT INTO applications
        (google_id, email, name, school, year, major, experience, why, puzzle, resume)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(a.googleId, a.email, a.name, a.school, a.year, a.major, a.experience, a.why, a.puzzle, a.resume);
    return true;
  } catch (e) {
    if (e instanceof Error && /UNIQUE constraint failed/.test(e.message)) return false;
    throw e;
  }
}
