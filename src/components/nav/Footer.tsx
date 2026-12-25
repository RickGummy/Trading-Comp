import { site } from "@/content/site";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`night ${styles.foot}`}>
      <div className={`wrap ${styles.inner}`}>
        <Logo />
        <p>
          {site.club}, {site.location}
          <br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p className={styles.small}>© {site.season.slice(-4)} {site.short}</p>
      </div>
    </footer>
  );
}
