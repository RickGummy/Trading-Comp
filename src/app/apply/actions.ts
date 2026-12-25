"use server";

import { revalidatePath } from "next/cache";
import { auth, devSignInEnabled, signIn, signOut } from "@/auth";
import { createApplication } from "@/lib/db";
import { site } from "@/content/site";

export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/apply" });
}

/** Local testing only; see devSignInEnabled in src/auth.ts. */
export async function signInForDev(formData: FormData) {
  if (!devSignInEnabled) return;
  await signIn("dev", { email: String(formData.get("email") ?? ""), redirectTo: "/apply" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/apply" });
}

export type FormState = {
  error?: string;
  fieldErrors?: Partial<Record<string, string>>;
  values?: Record<string, string>;
  done?: boolean;
};

const LIMITS = { short: 120, long: 1500 };

export async function submitApplication(_prev: FormState, formData: FormData): Promise<FormState> {
  const session = await auth();
  const googleId = session?.user?.id;
  const email = session?.user?.email;
  if (!googleId || !email) {
    return { error: "Your session expired. Sign in again." };
  }

  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const values = {
    name: get("name"),
    school: get("school"),
    year: get("year"),
    major: get("major"),
    experience: get("experience"),
    why: get("why"),
    puzzle: get("puzzle"),
    resume: get("resume"),
  };

  const fieldErrors: FormState["fieldErrors"] = {};
  for (const k of ["name", "school", "major"] as const) {
    if (!values[k]) fieldErrors[k] = "Required.";
    else if (values[k].length > LIMITS.short) fieldErrors[k] = "That's a bit long.";
  }
  for (const k of ["why", "puzzle"] as const) {
    if (!values[k]) fieldErrors[k] = "Required.";
    else if (values[k].length > LIMITS.long) fieldErrors[k] = `Keep it under ${LIMITS.long} characters.`;
  }
  if (!(site.apply.years as readonly string[]).includes(values.year)) fieldErrors.year = "Pick your year.";
  if (!(site.apply.experience as readonly string[]).includes(values.experience))
    fieldErrors.experience = "Pick one.";
  if (values.resume && !/^https?:\/\/\S+$/i.test(values.resume)) fieldErrors.resume = "Use a full link (https://…).";

  if (Object.keys(fieldErrors).length) {
    return { error: "A few things need fixing.", fieldErrors, values };
  }

  const ok = createApplication({ googleId, email, ...values, resume: values.resume || null });
  if (!ok) return { error: "This account has already applied. You can only apply once." };

  revalidatePath("/apply");
  return { done: true };
}
