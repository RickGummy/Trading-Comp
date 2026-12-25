import { theme } from "@/content/theme";
import styles from "./MathField.module.css";

// Things a trader might scribble in a margin.
const GLYPHS = [
  "E[X]", "σ²", "∑", "π", "Δ", "1/6", "√2", "ln 2", "0.693", "P(A|B)",
  "e", "∫", "3.5", "μ", "θ", "n!", "∞", "2.718", "Var(X)", "≈", "φ",
  "7/36", "λ", "0.5", "ρ", "100 @ 101", "∂", "β", "x̄", "i.i.d.",
  "1.618", "∏", "Γ", "≥", "4.25", "N(0,1)", "Cov", "±", "64", "13",
];

/** Deterministic PRNG so server and client render identical markup. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

type Props = {
  /** number of glyphs */
  count?: number;
  seed?: number;
  /** keep the middle quiet so headlines stay readable */
  quietCenter?: boolean;
  className?: string;
};

export function MathField({ count = 46, seed = 7, quietCenter = true, className }: Props) {
  const cls = `${styles.field} ${quietCenter ? styles.quiet : ""} ${className ?? ""}`;

  if (theme.backdrop === "blur") {
    return (
      <div className={`${cls} ${styles.blur}`} aria-hidden>
        <span style={{ left: "8%", top: "60%", background: "var(--blush)" }} />
        <span style={{ left: "24%", top: "20%", background: "var(--butter)" }} />
        <span style={{ left: "72%", top: "65%", background: "var(--sky)" }} />
        <span style={{ left: "84%", top: "18%", background: "var(--blush)" }} />
      </div>
    );
  }

  const r = rng(seed);
  const items = Array.from({ length: count }, (_, i) => {
    const depth = r(); // 0 = far, 1 = near
    return {
      text: GLYPHS[Math.floor(r() * GLYPHS.length)],
      left: r() * 100,
      top: r() * 100,
      size: 14 + depth * 34,
      opacity: 0.16 + depth * 0.34,
      dur: 26 + (1 - depth) * 30,
      delay: -r() * 40,
      dx: (r() - 0.5) * 60,
      italic: r() > 0.45,
      accent: i % 7 === 0,
    };
  });

  return (
    <div className={cls} aria-hidden>
      {items.map((g, i) => (
        <span
          key={i}
          className={`${styles.glyph} ${g.italic ? styles.italic : ""} ${g.accent ? styles.accent : ""}`}
          style={{
            left: `${g.left}%`,
            top: `${g.top}%`,
            fontSize: g.size,
            animationDuration: `${g.dur}s`,
            animationDelay: `${g.delay}s`,
            ["--o" as string]: g.opacity,
            ["--dx" as string]: `${g.dx}px`,
          }}
        >
          {g.text}
        </span>
      ))}
    </div>
  );
}
