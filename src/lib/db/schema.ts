import {
  customType,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

// After changing this file, run `npm run db:generate` and commit the new file in drizzle/.

export const applicationStatus = pgEnum("application_status", [
  "pending",
  "accepted",
  "waitlisted",
  "rejected",
]);

/**
 * One row per student. Fixed details get their own columns; everything else the
 * form asks goes in `answers`, keyed by question id, so questions can change
 * without a database migration.
 */
export const applications = pgTable(
  "applications",
  {
    id: serial("id").primaryKey(),
    /** The sign-in provider's id for the account, so one account applies once. */
    userId: text("user_id").notNull().unique(),
    email: text("email").notNull().unique(),
    name: text("name").notNull(),
    school: text("school").notNull(),
    answers: jsonb("answers").$type<Record<string, string>>().notNull(),

    // Review. Students don't see decisions until they're released.
    status: applicationStatus("status").notNull().default("pending"),
    notes: text("notes").notNull().default(""),
    decidedBy: text("decided_by"),
    decidedAt: timestamp("decided_at", { withTimezone: true }),

    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [index("applications_status_idx").on(t.status)],
);

export type Application = typeof applications.$inferSelect;

/** Raw file bytes. The two database drivers return different byte types, so both become a Buffer. */
const bytea = customType<{ data: Buffer; driverData: Uint8Array }>({
  dataType: () => "bytea",
  fromDriver: (value) => Buffer.from(value),
});

/**
 * Each application's résumé (PDF). Kept apart from `applications` so listing
 * applications never loads the files.
 */
export const resumes = pgTable("resumes", {
  applicationId: integer("application_id")
    .primaryKey()
    .references(() => applications.id, { onDelete: "cascade" }),
  filename: text("filename").notNull(),
  contentType: text("content_type").notNull(),
  size: integer("size").notNull(),
  data: bytea("data").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
