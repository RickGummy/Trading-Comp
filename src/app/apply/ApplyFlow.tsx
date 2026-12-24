"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { site } from "@/content/site";
import styles from "./apply.module.css";

// Frontend-only mock. Real Google OAuth + one-application-per-account
// enforcement will replace this local state later.

type User = { name: string; email: string };

const STORE = "tam-mock-application";
const EVT = "tam-mock-change";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVT, cb);
  };
}

function writeStore(value: string | null) {
  if (value === null) localStorage.removeItem(STORE);
  else localStorage.setItem(STORE, value);
  window.dispatchEvent(new Event(EVT));
}

export function ApplyFlow() {
  // Mock "already applied" check: undefined on the server, string|null in the browser
  const saved = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(STORE),
    () => undefined,
  );
  const [signedIn, setSignedIn] = useState<User | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const savedUser: User | null = saved ? JSON.parse(saved).user : null;
  const user = savedUser ?? signedIn;
  const stage =
    saved === undefined ? "loading" : saved ? "done" : signedIn ? "form" : "signin";

  function mockSignIn() {
    setSignedIn({ name: "Wolverine Trader", email: "you@umich.edu" });
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setSubmitting(true);
    setTimeout(() => {
      writeStore(JSON.stringify({ user, data }));
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 700);
  }

  function reset() {
    writeStore(null);
    setSignedIn(null);
  }

  if (stage === "loading") return <div className={styles.card} aria-busy />;

  if (stage === "signin") {
    return (
      <section className={`${styles.card} ${styles.signin}`}>
        <p className="eyebrow">
          {site.short} · {site.season}
        </p>
        <h1 className={`display ${styles.title}`}>
          Apply to <em>compete</em>
        </h1>
        <p className={styles.lede}>{site.apply.intro}</p>
        <button type="button" className={styles.google} onClick={mockSignIn}>
          <GoogleG />
          Continue with Google
        </button>
        <p className={styles.fine}>
          Applications close {site.applyDeadline}. One application per account.
        </p>
      </section>
    );
  }

  if (stage === "done") {
    return (
      <section className={`${styles.card} ${styles.signin}`}>
        <span className={styles.seal} aria-hidden>
          ✿
        </span>
        <h1 className={`display ${styles.title}`}>
          You&rsquo;re <em>in the queue</em>.
        </h1>
        <p className={styles.lede}>
          Thanks{user ? `, ${user.name.split(" ")[0]}` : ""}. We got your
          application and will email you with a decision. You can only apply
          once, so there&rsquo;s nothing else to do for now.
        </p>
        <button type="button" className={styles.devReset} onClick={reset}>
          Reset mock (dev only)
        </button>
      </section>
    );
  }

  return (
    <section className={`${styles.card} ${styles.formCard}`}>
      <header className={styles.formHead}>
        <div>
          <p className="eyebrow">Application</p>
          <h1 className={`display ${styles.title}`}>
            Tell us about <em>you</em>
          </h1>
        </div>
        {user && (
          <div className={styles.who}>
            <span className={styles.avatar}>{user.name[0]}</span>
            <span>
              {user.name}
              <small>{user.email}</small>
            </span>
          </div>
        )}
      </header>

      <form className={styles.form} onSubmit={submit}>
        <fieldset>
          <legend>
            <span>01</span> Basics
          </legend>
          <div className={styles.row}>
            <Field label="Full name" name="name" defaultValue={user?.name} required />
            <Field label="School" name="school" placeholder="University of Michigan" required />
          </div>
          <div className={styles.row}>
            <label className={styles.field}>
              <span>Year</span>
              <select name="year" required defaultValue="">
                <option value="" disabled>
                  Select…
                </option>
                {site.apply.years.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
            <Field label="Major" name="major" placeholder="e.g. Math, CS, Econ" required />
          </div>
        </fieldset>

        <fieldset>
          <legend>
            <span>02</span> Experience
          </legend>
          <div className={styles.choices} role="radiogroup">
            {site.apply.experience.map((x, i) => (
              <label key={x} className={styles.choice}>
                <input type="radio" name="experience" value={x} required defaultChecked={i === 0} />
                <span>{x}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>
            <span>03</span> Short answers
          </legend>
          {site.apply.questions.map((q) => (
            <label key={q.id} className={styles.field}>
              <span>
                {q.label} <small>{q.hint}</small>
              </span>
              <textarea name={q.id} rows={4} maxLength={800} required />
            </label>
          ))}
          <Field
            label="Résumé link (optional)"
            name="resume"
            type="url"
            placeholder="https://drive.google.com/…"
          />
        </fieldset>

        <div className={styles.submitRow}>
          <p className={styles.fine}>
            Submitting is final — you can only apply once.
          </p>
          <button type="submit" className={styles.submit} disabled={submitting}>
            {submitting ? "Sending…" : "Submit application"}
          </button>
        </div>
      </form>
    </section>
  );
}

function Field({
  label,
  ...input
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input type="text" {...input} />
    </label>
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
