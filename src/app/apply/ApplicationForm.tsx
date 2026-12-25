"use client";

import { useActionState } from "react";
import { site } from "@/content/site";
import { submitApplication, type FormState } from "./actions";
import styles from "./apply.module.css";

type Props = {
  user: { name: string; email: string; image: string | null };
  signOut: () => Promise<void>;
};

export function ApplicationForm({ user, signOut }: Props) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitApplication, {});
  const v = state.values ?? {};
  const err = state.fieldErrors ?? {};

  return (
    <section className={`${styles.card} ${styles.formCard}`}>
      <header className={styles.formHead}>
        <div>
          <p className="eyebrow">Application</p>
          <h1 className={`display ${styles.title}`}>
            Tell us about <em>you</em>
          </h1>
        </div>
        <div className={styles.who}>
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.image} alt="" className={styles.avatar} referrerPolicy="no-referrer" />
          ) : (
            <span className={styles.avatar}>{user.name[0] ?? "?"}</span>
          )}
          <span>
            {user.name}
            <small>{user.email}</small>
          </span>
          <form action={signOut}>
            <button type="submit" className={styles.textBtn}>
              Not you?
            </button>
          </form>
        </div>
      </header>

      <form className={styles.form} action={action} noValidate>
        {state.error && (
          <p className={styles.formError} role="alert">
            {state.error}
          </p>
        )}

        <fieldset>
          <legend>
            <span>01</span> Basics
          </legend>
          <div className={styles.row}>
            <Field label="Full name" name="name" defaultValue={v.name ?? user.name} error={err.name} />
            <Field label="School" name="school" placeholder="University of Michigan" defaultValue={v.school} error={err.school} />
          </div>
          <div className={styles.row}>
            <label className={styles.field}>
              <span>Year</span>
              <select name="year" defaultValue={v.year ?? ""} aria-invalid={!!err.year}>
                <option value="" disabled>
                  Select…
                </option>
                {site.apply.years.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
              {err.year && <em className={styles.err}>{err.year}</em>}
            </label>
            <Field label="Major" name="major" placeholder="e.g. Math, CS, Econ" defaultValue={v.major} error={err.major} />
          </div>
        </fieldset>

        <fieldset>
          <legend>
            <span>02</span> Experience
          </legend>
          <div className={styles.choices} role="radiogroup">
            {site.apply.experience.map((x, i) => (
              <label key={x} className={styles.choice}>
                <input
                  type="radio"
                  name="experience"
                  value={x}
                  defaultChecked={v.experience ? v.experience === x : i === 0}
                />
                <span>{x}</span>
              </label>
            ))}
          </div>
          {err.experience && <em className={styles.err}>{err.experience}</em>}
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
              <textarea name={q.id} rows={4} maxLength={1500} defaultValue={v[q.id]} aria-invalid={!!err[q.id]} />
              {err[q.id] && <em className={styles.err}>{err[q.id]}</em>}
            </label>
          ))}
          <Field
            label="Résumé link (optional)"
            name="resume"
            type="url"
            placeholder="https://drive.google.com/…"
            defaultValue={v.resume}
            error={err.resume}
          />
        </fieldset>

        <div className={styles.submitRow}>
          <p className={styles.fine}>Submitting is final — you can only apply once.</p>
          <button type="submit" className={styles.submit} disabled={pending}>
            {pending ? "Sending…" : "Submit application"}
          </button>
        </div>
      </form>
    </section>
  );
}

function Field({
  label,
  error,
  ...input
}: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input type="text" aria-invalid={!!error} {...input} />
      {error && <em className={styles.err}>{error}</em>}
    </label>
  );
}
