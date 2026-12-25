import { LIMITS, OTHER, questions, type Question } from "@/content/application";

export type Resume = { filename: string; contentType: string; data: Buffer };

type Result = {
  /** Cleaned answers by question id. Echoed back to the form when something needs fixing. */
  values: Record<string, string>;
  fieldErrors: Record<string, string>;
  resume: Resume | null;
};

/** Checks a submitted application against the questions in src/content/application.ts. */
export async function readApplication(formData: FormData): Promise<Result> {
  const values: Record<string, string> = {};
  const fieldErrors: Record<string, string> = {};
  let resume: Resume | null = null;
  const text = (key: string) => {
    const v = formData.get(key);
    return typeof v === "string" ? v.trim() : "";
  };

  for (const q of questions) {
    if (q.kind === "accountEmail") continue; // taken from the session, never the form

    if (q.kind === "file") {
      const result = await readPdf(formData.get(q.id), q.maxBytes);
      if (typeof result === "string") fieldErrors[q.id] = result;
      else resume = result;
      continue;
    }

    let value = text(q.id);
    if (q.kind === "choice" && q.other && (value === OTHER || (!value && text(`${q.id}Other`)))) {
      // Typing in "Other" counts as picking it, for browsers without JavaScript.
      values[`${q.id}Other`] = text(`${q.id}Other`);
      value = values[`${q.id}Other`];
      values[q.id] = OTHER;
      if (!value) fieldErrors[q.id] = "Type your university.";
      else if (value.length > LIMITS.short) fieldErrors[q.id] = "That\u2019s a bit long.";
      continue;
    }

    values[q.id] = value;
    if (!value) {
      if (!q.optional) fieldErrors[q.id] = q.kind === "choice" || q.kind === "scale" ? "Pick one." : "Required.";
      continue;
    }
    const problem = check(q, value);
    if (problem) fieldErrors[q.id] = problem;
    else if (q.kind === "short" && q.format === "linkedin") values[q.id] = withScheme(value);
  }

  return { values, fieldErrors, resume };
}

function check(q: Question, value: string): string | undefined {
  switch (q.kind) {
    case "short": {
      const max = q.max ?? LIMITS.short;
      if (value.length > max) return `Keep it under ${max} characters.`;
      if (q.format === "phone") {
        const digits = value.replace(/\D/g, "").length;
        if (!/^[+()\d\s.-]+$/.test(value) || digits < 7 || digits > 15)
          return "Enter a phone number, like (734) 555-0123.";
      }
      if (q.format === "linkedin" && !isLinkedIn(withScheme(value)))
        return "Paste the link to your LinkedIn profile (linkedin.com/in/\u2026).";
      return;
    }
    case "long": {
      const max = q.max ?? LIMITS.long;
      if (value.length > max) return `Keep it under ${max} characters.`;
      return;
    }
    case "choice":
      return q.options.includes(value) ? undefined : "Pick one.";
    case "scale": {
      const n = Number(value);
      return /^\d+$/.test(value) && n >= q.min && n <= q.max ? undefined : "Pick one.";
    }
  }
}

function withScheme(url: string): string {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function isLinkedIn(url: string): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return host === "linkedin.com" || host.endsWith(".linkedin.com");
  } catch {
    return false;
  }
}

/** Accepts a real PDF up to maxBytes; returns an error message otherwise. */
async function readPdf(entry: FormDataEntryValue | null, maxBytes: number): Promise<Resume | string> {
  if (!(entry instanceof File) || entry.size === 0) return "Attach your résumé as a PDF.";
  const mb = Math.round(maxBytes / 1024 / 1024);
  if (entry.size > maxBytes) return `That file is over ${mb} MB. Export a smaller PDF.`;

  const data = Buffer.from(await entry.arrayBuffer());
  // Check the file itself, not just its name: PDFs start with "%PDF-" near the top.
  if (!data.subarray(0, 1024).includes("%PDF-")) return "That file isn\u2019t a PDF. Export your résumé as a PDF.";

  const base = entry.name.split(/[\\/]/).pop() || "resume.pdf";
  const filename = base.replace(/[\u0000-\u001f]/g, "").slice(0, 200);
  return { filename, contentType: "application/pdf", data };
}
