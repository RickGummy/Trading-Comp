"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { panelAt } from "@/lib/panels";
import { scrollToId } from "@/lib/smoothScroll";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import styles from "./Nav.module.css";

const BAR_CENTER = 46; // px from the top of the screen

function goTo(e: MouseEvent, id: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // let "open in new tab" work
  e.preventDefault();
  history.replaceState(null, "", `#${id}`);
  scrollToId(id);
}

export function Nav({ minimal = false }: { minimal?: boolean }) {
  // Glass shows what's behind it, so the text color follows the section underneath.
  const [onLight, setOnLight] = useState(false);

  useEffect(() => {
    const update = () => {
      if (minimal) {
        setOnLight(window.scrollY > 24);
        return;
      }
      setOnLight(panelAt(BAR_CENTER, window.scrollY)?.light ?? false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [minimal]);

  return (
    <header className={`${styles.bar} ${onLight ? styles.light : "night"}`} data-intro-fade>
      <div className={styles.glass}>
        <Logo fullName />
        {!minimal && (
          <nav className={styles.links} aria-label="Sections">
            {site.nav.map((l) => (
              // Not a <Link>: its own scrolling would fight the smooth scroll.
              <a key={l.id} href={`#${l.id}`} onClick={(e) => goTo(e, l.id)}>
                {l.label}
              </a>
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
