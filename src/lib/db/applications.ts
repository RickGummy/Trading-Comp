import { eq, or } from "drizzle-orm";
import { getDb } from ".";
import { applications, resumes } from "./schema";

export type NewApplication = {
  userId: string;
  email: string;
  name: string;
  school: string;
  answers: Record<string, string>;
  resume: { filename: string; contentType: string; data: Buffer };
};

export async function hasApplied(userId: string, email: string): Promise<boolean> {
  const db = await getDb();
  const [row] = await db
    .select({ id: applications.id })
    .from(applications)
    .where(or(eq(applications.userId, userId), eq(applications.email, email.toLowerCase())))
    .limit(1);
  return Boolean(row);
}

/**
 * Saves the application and its résumé together. Returns false if this account
 * or email already applied.
 */
export async function createApplication({ resume, ...application }: NewApplication): Promise<boolean> {
  const db = await getDb();
  return db.transaction(async (tx) => {
    const [saved] = await tx
      .insert(applications)
      .values({ ...application, email: application.email.toLowerCase() })
      .onConflictDoNothing()
      .returning({ id: applications.id });
    if (!saved) return false;
    await tx.insert(resumes).values({ applicationId: saved.id, ...resume, size: resume.data.length });
    return true;
  });
}
