import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { auth, devSignInEnabled, googleConfigured } from "@/auth";
import { hasApplied } from "@/lib/db/applications";
import { site } from "@/content/site";
import { Nav } from "@/components/nav/Nav";
import { ApplicationForm } from "./ApplicationForm";
import { signInForDev, signInWithGoogle, signOutAction } from "./actions";
import styles from "./apply.module.css";

export const metadata: Metadata = {
  title: `Apply · ${site.name}`,
};

export default function ApplyPage({ searchParams }: PageProps<"/apply">) {
  return (
    <>
      <Nav minimal />
      <main className={styles.page}>
        <div className={`wrap ${styles.inner}`}>
          <Suspense fallback={<section className={styles.card} aria-busy />}>
            <ApplyGate searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
    </>
  );
}

/** Per-request: picks the card based on who's signed in and whether they applied. */
async function ApplyGate({ searchParams }: Pick<PageProps<"/apply">, "searchParams">) {
  await connection();
  const session = googleConfigured || devSignInEnabled ? await auth() : null;
  const user = session?.user;
  if (!user) {
    const { error } = await searchParams;
    return <SignInCard configured={googleConfigured} notEdu={error === "edu"} />;
  }

  const applied = user.id && user.email ? await hasApplied(user.id, user.email) : false;
  if (applied) return <DoneCard name={user.name ?? ""} />;

  return (
    <ApplicationForm
      user={{ name: user.name ?? "", email: user.email ?? "", image: user.image ?? null }}
      signOut={signOutAction}
    />
  );
}

function SignInCard({ configured, notEdu }: { configured: boolean; notEdu: boolean }) {
  return (
    <section className={`${styles.card} ${styles.signin}`}>
      <p className="eyebrow">
        {site.short} · {site.season}
      </p>
      <h1 className={`display ${styles.title}`}>
        Apply to <em>compete</em>
      </h1>
      <p className={styles.lede}>{site.apply.intro}</p>
      {notEdu && (
        <p className={styles.formError} role="alert">
          That account isn&rsquo;t a .edu email. Sign in with your school account to apply.
        </p>
      )}
      <form action={signInWithGoogle}>
        <button type="submit" className={styles.google} disabled={!configured}>
          <GoogleG />
          Continue with Google
        </button>
      </form>
      {configured ? (
        <p className={styles.fine}>
          Applications close {site.applyDeadline}. One application per account.
        </p>
      ) : (
        <p className={styles.notice}>
          Google sign-in isn&rsquo;t configured yet. Add <code>AUTH_SECRET</code>,{" "}
          <code>AUTH_GOOGLE_ID</code> and <code>AUTH_GOOGLE_SECRET</code> to{" "}
          <code>.env.local</code> and restart the server.
        </p>
      )}
      {devSignInEnabled && (
        <form action={signInForDev} className={styles.dev}>
          <label className={styles.field}>
            <span>
              Test sign-in <small>Local development only. Any .edu email works.</small>
            </span>
            <input type="email" name="email" required defaultValue="test@umich.edu" />
          </label>
          <button type="submit" className={styles.submit}>
            Continue as test user
          </button>
        </form>
      )}
    </section>
  );
}

function DoneCard({ name }: { name: string }) {
  const first = name.split(" ")[0];
  return (
    <section className={`${styles.card} ${styles.signin}`}>
      <span className={styles.seal} aria-hidden>
        ∎
      </span>
      <h1 className={`display ${styles.title}`}>
        You&rsquo;re <em>in the queue</em>.
      </h1>
      <p className={styles.lede}>
        Thanks{first ? `, ${first}` : ""}. We got your application and will email you with a
        decision. You can only apply once, so there&rsquo;s nothing else to do for now.
      </p>
      <form action={signOutAction}>
        <button type="submit" className={styles.textBtn}>
          Sign out
        </button>
      </form>
    </section>
  );
}

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.5 5.8c4.4-4 6.8-10 6.8-17.2z" />
      <path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8l7.8-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}
