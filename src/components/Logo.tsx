import Link from "next/link";
import { Bloom } from "./flora/Flowers";
import styles from "./Logo.module.css";

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label="TAM home">
      <Bloom className={styles.mark} />
      <span className={styles.word}>tam</span>
    </Link>
  );
}
