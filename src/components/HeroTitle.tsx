"use client";

import { useEffect, useRef } from "react";
import styles from "./HeroTitle.module.css";

const TICKS = "0123456789$%+−Δσπ";
const SCRAMBLE_MS = 420;
const INTRO_MS = 4600; // a little longer than the last intro animation

// How letters react to the cursor. Distances are in multiples of the font size.
const REACH = 1.1;
const LIFT = 0.17;
const STIFFNESS = 170;
const DAMPING = 13;

/** Flickers one letter through ticker symbols, then settles on the real one. */
function scramble(letter: HTMLElement) {
  if (letter.dataset.tick) return;
  const end = performance.now() + SCRAMBLE_MS;
  const next = () => {
    if (performance.now() >= end) {
      delete letter.dataset.tick;
      return;
    }
    letter.dataset.tick = TICKS[Math.floor(Math.random() * TICKS.length)];
    setTimeout(next, 55);
  };
  next();
}

/** Headline whose letters rise toward the cursor and scramble when clicked. */
export function HeroTitle({ lines, className }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  // Opening animation: CSS runs it, this adds the letter flicker and skipping.
  useEffect(() => {
    const root = document.documentElement;
    const title = ref.current;
    if (!title || root.dataset.intro !== "play") return;

    const onStart = (e: AnimationEvent) => {
      if (e.target instanceof HTMLElement && e.target.dataset.letter) scramble(e.target);
    };
    const finish = () => {
      root.dataset.intro = "done";
    };
    const skipOn = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    const timer = setTimeout(finish, INTRO_MS);
    title.addEventListener("animationstart", onStart);
    skipOn.forEach((type) => window.addEventListener(type, finish, { once: true, passive: true }));
    return () => {
      clearTimeout(timer);
      title.removeEventListener("animationstart", onStart);
      skipOn.forEach((type) => window.removeEventListener(type, finish));
    };
  }, []);

  useEffect(() => {
    const title = ref.current;
    if (!title || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = Array.from(title.querySelectorAll<HTMLElement>("[data-letter]"), (el) => ({
      el,
      heat: 0, // 0 = at rest, 1 = directly under the cursor
      speed: 0,
    }));
    let cursor: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;

    /** Letter centers at rest, ignoring the transforms applied below. */
    const distanceTo = (el: HTMLElement, point: { x: number; y: number }, box: DOMRect) =>
      Math.hypot(
        point.x - (box.left + el.offsetLeft + el.offsetWidth / 2),
        point.y - (box.top + el.offsetTop + el.offsetHeight / 2),
      );

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const box = title.getBoundingClientRect();
      const reach = parseFloat(getComputedStyle(title).fontSize) * REACH;
      const targets = letters.map((l) => (cursor ? Math.exp(-((distanceTo(l.el, cursor, box) / reach) ** 2)) : 0));

      let moving = false;
      letters.forEach((l, i) => {
        l.speed += ((targets[i] - l.heat) * STIFFNESS - l.speed * DAMPING) * dt;
        l.heat += l.speed * dt;
        if (Math.abs(l.speed) > 0.002 || Math.abs(targets[i] - l.heat) > 0.002) moving = true;
        else l.heat = targets[i];
        l.el.style.transform = `translateY(${(-l.heat * LIFT).toFixed(4)}em) scale(${(1 + l.heat * 0.1).toFixed(4)})`;
        l.el.style.setProperty("--heat", `${Math.round(Math.min(1, Math.max(0, l.heat)) * 100)}%`);
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      cursor = { x: e.clientX, y: e.clientY };
      wake();
    };
    const onLeave = () => {
      cursor = null;
      wake();
    };
    // Ripples outward from the click.
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const onClick = (e: MouseEvent) => {
      const box = title.getBoundingClientRect();
      for (const { el } of letters) {
        const timer = setTimeout(() => {
          timers.delete(timer);
          scramble(el);
        }, distanceTo(el, { x: e.clientX, y: e.clientY }, box) * 0.7);
        timers.add(timer);
      }
    };

    const hero = title.closest("section") ?? title;
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    hero.addEventListener("pointercancel", onLeave);
    title.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      hero.removeEventListener("pointercancel", onLeave);
      title.removeEventListener("click", onClick);
    };
  }, []);

  const starts = lines.map((_, l) => lines.slice(0, l).join("").length);
  return (
    <h1 ref={ref} className={`${styles.title} ${className ?? ""}`} aria-label={lines.join(" ")}>
      {lines.map((text, l) => (
        <span key={text} className={styles.line} aria-hidden>
          {Array.from(text, (char, i) => (
            <span
              key={i}
              data-letter={char}
              className={styles.letter}
              style={{ ["--i" as string]: starts[l] + i }}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
