"use server";

import { revalidatePath } from "next/cache";
import { auth, devSignInEnabled, isEduEmail, signIn, signOut } from "@/auth";
import { createApplication } from "@/lib/db/applications";
import { readApplication } from "./validate";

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

export async function submitApplication(_prev: FormState, formData: FormData): Promise<FormState> {
  const session = await auth();
  const userId = session?.user?.id;
  const email = session?.user?.email;
  if (!userId || !email) {
    return { error: "Your session expired. Sign in again." };
  }
  if (!isEduEmail(email)) {
    return { error: "Applications are only open to .edu accounts. Sign out and use your school email." };
  }

  const { values, fieldErrors, resume } = await readApplication(formData);
  if (Object.keys(fieldErrors).length || !resume) {
    return { error: "A few things need fixing.", fieldErrors, values };
  }

  // Name and university get their own columns; every other answer is kept by question id.
  const { name, school, schoolOther, ...answers } = values;
  const ok = await createApplication({
    userId,
    email,
    name,
    school: schoolOther ?? school,
    answers,
    resume,
  });
  if (!ok) return { error: "This account has already applied. You can only apply once." };

  revalidatePath("/apply");
  return { done: true };
}
