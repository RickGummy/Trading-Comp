"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { LIMITS, OTHER, sections, type Question } from "@/content/application";
import { submitApplication, type FormState } from "./actions";
import styles from "./apply.module.css";

type Props = {
  user: { name: string; email: string; image: string | null };
  signOut: () => Promise<void>;
};

type Values = Record<string, string>;

export function ApplicationForm({ user, signOut }: Props) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitApplication, {});
  const form = useRef<HTMLFormElement>(null);
  const values: Values = state.values ?? { name: user.name };
  const errors = state.fieldErrors ?? {};

  // The form is long, so take the student to the first answer that needs fixing.
  useEffect(() => {
    if (!state.fieldErrors) return;
    form.current
      ?.querySelector<HTMLElement>('input[aria-invalid="true"], textarea[aria-invalid="true"], input[data-invalid]')
      ?.focus();
  }, [state]);

  // Submitting this way keeps what was typed and the chosen file if the server
  // sends the form back; a plain form action would clear them. Without
  // JavaScript the browser posts the form to the same action instead.
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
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

      <form ref={form} className={styles.form} action={action} onSubmit={onSubmit} noValidate>
        {sections.map((section, i) => (
          <fieldset key={section.title}>
            <legend>
              <span>{String(i + 1).padStart(2, "0")}</span> {section.title}
            </legend>
            {section.questions.map((q) => (
              <Field key={q.id} q={q} values={values} error={errors[q.id]} email={user.email} result={state} />
            ))}
          </fieldset>
        ))}

        {state.error && (
          <p className={styles.formError} role="alert">
            {state.error}
          </p>
        )}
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

type FieldProps = {
  q: Question;
  values: Values;
  error?: string;
  email: string;
  /** The latest server result, so the résumé field knows when its error is stale. */
  result: FormState;
};

function Field({ q, values, error, email, result }: FieldProps) {
  const described = describedBy(q, error);
  const common = { id: q.id, name: q.id, "aria-invalid": !!error, "aria-describedby": described };

  switch (q.kind) {
    case "short":
      return (
        <Shell q={q} error={error}>
          <input
            {...common}
            type={q.inputType ?? "text"}
            autoComplete={q.autoComplete}
            maxLength={q.max ?? LIMITS.short}
            defaultValue={values[q.id]}
          />
        </Shell>
      );
    case "long":
      return (
        <Shell q={q} error={error}>
          <textarea {...common} rows={4} maxLength={q.max ?? LIMITS.long} defaultValue={values[q.id]} />
        </Shell>
      );
    case "accountEmail":
      return (
        <Shell q={q}>
          <input id={q.id} type="email" value={email} readOnly aria-describedby={`${q.id}-help`} />
          <span id={`${q.id}-help`} className={styles.help}>
            From your sign-in.
          </span>
        </Shell>
      );
    case "choice":
      return (
        <Shell q={q} error={error} group>
          <div
            className={q.inline ? styles.chips : styles.choices}
            role="radiogroup"
            aria-labelledby={`${q.id}-label`}
            aria-describedby={described}
            aria-invalid={!!error}
          >
            {q.options.map((option) => (
              <Radio key={option} name={q.id} value={option} values={values} invalid={!!error} chip={q.inline}>
                {option}
              </Radio>
            ))}
            {q.other && <OtherChoice q={q} values={values} invalid={!!error} />}
          </div>
        </Shell>
      );
    case "scale": {
      const steps = Array.from({ length: q.max - q.min + 1 }, (_, i) => String(q.min + i));
      return (
        <Shell q={q} error={error} group>
          <div
            role="radiogroup"
            aria-labelledby={`${q.id}-label`}
            aria-describedby={described}
            aria-invalid={!!error}
          >
            <div className={`${styles.chips} ${styles.scale}`}>
              {steps.map((step) => (
                <Radio key={step} name={q.id} value={step} values={values} invalid={!!error} chip>
                  {step}
                </Radio>
              ))}
            </div>
            <div className={styles.scaleEnds} aria-hidden>
              <span>{q.minLabel}</span>
              <span>{q.maxLabel}</span>
            </div>
          </div>
        </Shell>
      );
    }
    case "file":
      return <FileField q={q} error={error} result={result} />;
  }
}

/** A question's label, any notes under it, and its error. */
function Shell({
  q,
  error,
  group,
  children,
}: {
  q: Question;
  error?: string;
  group?: boolean;
  children: React.ReactNode;
}) {
  const label = (
    <>
      {q.label}
      {q.optional && <small>Optional</small>}
    </>
  );
  return (
    <div className={styles.field}>
      {group ? (
        <span id={`${q.id}-label`} className={styles.prompt}>
          {label}
        </span>
      ) : (
        <label htmlFor={q.id} className={styles.prompt}>
          {label}
        </label>
      )}
      {q.description && (
        <div id={`${q.id}-help`} className={styles.help}>
          {q.description.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}
      {children}
      {error && (
        <em id={`${q.id}-error`} className={styles.err}>
          {error}
        </em>
      )}
    </div>
  );
}

function describedBy(q: Question, error?: string) {
  return [q.description && `${q.id}-help`, error && `${q.id}-error`].filter(Boolean).join(" ") || undefined;
}

function Radio({
  name,
  value,
  values,
  invalid,
  chip,
  children,
}: {
  name: string;
  value: string;
  values: Values;
  invalid: boolean;
  chip?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={`${styles.choice} ${chip ? styles.chip : ""}`}>
      <input
        type="radio"
        name={name}
        value={value}
        defaultChecked={values[name] === value}
        data-invalid={invalid || undefined}
      />
      <span>{children}</span>
    </label>
  );
}

/** "Other:" with a text box; typing in the box picks it. */
function OtherChoice({ q, values, invalid }: { q: Question; values: Values; invalid: boolean }) {
  const radio = useRef<HTMLInputElement>(null);
  const pick = () => {
    if (radio.current) radio.current.checked = true;
  };
  return (
    <label className={styles.choice}>
      <input
        ref={radio}
        type="radio"
        name={q.id}
        value={OTHER}
        defaultChecked={values[q.id] === OTHER}
        data-invalid={invalid || undefined}
      />
      <span>
        Other:
        <input
          type="text"
          name={`${q.id}Other`}
          className={styles.otherInput}
          aria-label="Other"
          maxLength={LIMITS.short}
          defaultValue={values[`${q.id}Other`]}
          onFocus={pick}
          onInput={pick}
        />
      </span>
    </label>
  );
}

function FileField({ q, error, result }: { q: Extract<Question, { kind: "file" }>; error?: string; result: FormState }) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  // Picking a new file clears the server's complaint about the last one.
  const [pickedAfter, setPickedAfter] = useState<FormState | null>(null);
  const shown = problem ?? (pickedAfter === result ? undefined : error);
  const mb = Math.round(q.maxBytes / 1024 / 1024);

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    setPickedAfter(result);
    setProblem(null);
    setFileName(null);
    if (!file) return;
    const issue =
      file.size > q.maxBytes
        ? `That file is over ${mb} MB. Export a smaller PDF.`
        : file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)
          ? "That file isn\u2019t a PDF. Export your résumé as a PDF."
          : null;
    if (issue) {
      input.value = "";
      setProblem(issue);
    } else {
      setFileName(file.name);
    }
  }

  return (
    <Shell q={q} error={shown}>
      <div className={`${styles.drop} ${fileName ? styles.dropFilled : ""}`}>
        <input
          id={q.id}
          name={q.id}
          type="file"
          accept={q.accept}
          onChange={onChange}
          aria-invalid={!!shown}
          aria-describedby={describedBy(q, shown)}
        />
        {fileName ? (
          <span>
            <strong>{fileName}</strong>
            <small>Click to choose a different file</small>
          </span>
        ) : (
          <span>
            <strong>Choose a PDF</strong> or drop it here
            <small>PDF, up to {mb} MB</small>
          </span>
        )}
      </div>
    </Shell>
  );
}
