import Link from "next/link";
import styles from "./Logo.module.css";

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label="TAM home">
      <span className={styles.mark} aria-hidden>
        Δ
      </span>
      <span className={styles.word}>tam</span>
    </Link>
  );
}
