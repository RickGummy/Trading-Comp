import { site } from "@/content/site";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.foot}>
      <div className={`wrap ${styles.inner}`}>
        <Logo />
        <p>
          {site.club} · {site.location}
        </p>
        <p className={styles.small}>© {site.season.slice(-4)} {site.short}</p>
      </div>
    </footer>
  );
}
