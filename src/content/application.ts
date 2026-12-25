// The application's questions, in order. The form and the server's checks both
// read this file, so a question is changed in one place.
//
// Each id is the key its answer is saved under. Renaming an id leaves answers
// already submitted under the old one.

type Base = {
  id: string;
  label: string;
  /** Lines shown under the question. */
  description?: readonly string[];
  optional?: boolean;
};

export type Question = Base &
  (
    | {
        kind: "short";
        max?: number;
        inputType?: "text" | "tel" | "url";
        autoComplete?: string;
        /** Extra checks beyond length. */
        format?: "phone" | "linkedin";
      }
    | { kind: "long"; max?: number }
    /** The signed-in account's email, shown but not editable. */
    | { kind: "accountEmail" }
    | { kind: "choice"; options: readonly string[]; other?: boolean; inline?: boolean }
    | { kind: "scale"; min: number; max: number; minLabel: string; maxLabel: string }
    | { kind: "file"; accept: string; maxBytes: number }
  );

export type Section = { title: string; questions: readonly Question[] };

export const LIMITS = { short: 300, long: 2000 };

/** The radio value for an "Other" choice; its text arrives as `${id}Other`. */
export const OTHER = "__other__";

export const sections: readonly Section[] = [
  {
    title: "Basics",
    questions: [
      { id: "name", kind: "short", label: "Full Name", max: 120, autoComplete: "name" },
      { id: "email", kind: "accountEmail", label: "Email (.edu)" },
      {
        id: "phone",
        kind: "short",
        label: "Phone Number",
        max: 30,
        inputType: "tel",
        autoComplete: "tel",
        format: "phone",
      },
      {
        id: "graduationYear",
        kind: "choice",
        label: "Graduation Year",
        options: ["2026", "2027", "2028", "2029"],
        inline: true,
      },
    ],
  },
  {
    title: "Résumé",
    questions: [
      {
        id: "resume",
        kind: "file",
        label: "Resume Drop",
        accept: "application/pdf,.pdf",
        maxBytes: 5 * 1024 * 1024,
      },
      {
        id: "linkedin",
        kind: "short",
        label: "LinkedIn Link",
        optional: true,
        inputType: "url",
        format: "linkedin",
      },
    ],
  },
  {
    title: "Experience",
    questions: [
      {
        id: "quantWork",
        kind: "long",
        label: 'Have you ever worked in Quantitative finance before? If not, respond "N/A".',
        description: [
          "Note: Do not include non-employment experiences in this question (discovery days, research, etc) - you will be able to list these later in the application.",
          "Please format your response as Company - Position (Year) and separate experiences with commas.",
          'Eg: "Susquehanna - Quant Trading Intern (2025), IMC - Software Engineering Intern (2024)"',
        ],
      },
      {
        id: "quantOther",
        kind: "long",
        label:
          'Do you have any non-employment experiences in quantitative finance? If not, respond "N/A".',
        description: [
          "Please format your response as Company/Lab - Experience (Year) and separate experiences with commas.",
          'Eg: "DE Shaw - Nexus Fellow (2025), IMC - Launchpad Participant (2024)"',
        ],
      },
      {
        id: "otherWork",
        kind: "long",
        label: 'What other relevant work experience do you have? If none, respond "N/A".',
      },
      {
        id: "nextSummer",
        kind: "short",
        label:
          'Do you have plans for next summer\u2019s internship or fulltime? If not, respond "N/A".',
        description: [
          "Please format your response as Company - Position (Year).",
          'Eg: "Old Mission - Quant Trader (2026)"',
        ],
      },
    ],
  },
  {
    title: "A few more",
    questions: [
      {
        id: "school",
        kind: "choice",
        label: "What University do you Attend?",
        options: ["University of Michigan"],
        other: true,
      },
      {
        id: "pokerLevel",
        kind: "scale",
        label: "What is your poker level? [Will not affect your acceptance]",
        min: 1,
        max: 10,
        minLabel: "Beginner",
        maxLabel: "Pro",
      },
      {
        id: "referral",
        kind: "short",
        label:
          'Were you referred to this year\u2019s trading competition by a member of Traders at Michigan? If yes, type their full name. If no, type "N/A".',
      },
    ],
  },
];

export const questions: readonly Question[] = sections.flatMap((s) => s.questions);
