"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import styles from "./Nav.module.css";

export function Nav({ minimal = false }: { minimal?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.bar} ${scrolled ? styles.scrolled : "night"}`} data-intro-fade>
      <div className={`wrap ${styles.inner}`}>
        <Logo />
        {!minimal && (
          <nav className={styles.links} aria-label="Sections">
            {site.nav.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        )}
        <Link href={minimal ? "/" : "/apply"} className={styles.cta}>
          {minimal ? "← Back home" : "Apply"}
        </Link>
      </div>
    </header>
  );
}
