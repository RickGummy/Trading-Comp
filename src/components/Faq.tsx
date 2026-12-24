import styles from "./Faq.module.css";

export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className={styles.list}>
      {items.map((it) => (
        <details key={it.q} className={styles.item}>
          <summary>
            <span>{it.q}</span>
            <span className={styles.icon} aria-hidden />
          </summary>
          <p>{it.a}</p>
        </details>
      ))}
    </div>
  );
}
