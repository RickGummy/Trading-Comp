import Link from "next/link";
import styles from "./Logo.module.css";

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label="TAM home">
      <svg className={styles.mark} viewBox="21 104 470 304" aria-hidden>
        <path
          fill="var(--logo-ink)"
          d="M139 203 167.5 252 106 360H284L374 203 403 252 341 360H406L389 330 418 281 491 408H21Z"
        />
        <path className={styles.bar} fill="#ff9800" d="M294 104 323 154 205 360H147Z" />
      </svg>
      <span className={styles.word}>TAM</span>
    </Link>
  );
}
