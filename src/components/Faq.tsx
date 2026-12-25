"use client";

import { useId, useState } from "react";
import styles from "./Faq.module.css";

/** Accordion that keeps at most one answer open. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <div className={styles.list}>
      {items.map((it, i) => (
        <div key={it.q} className={styles.item} data-open={open === i || undefined}>
          <h3>
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{it.q}</span>
              <span className={styles.icon} aria-hidden />
            </button>
          </h3>
          <div id={`${id}-${i}`} className={styles.answer}>
            <div>
              <p>{it.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
