import type { ReactNode } from "react";
import styles from "./Landscape.module.css";

// A mountain range drawn like price charts, one ridge a line chart and the next a candlestick chart.
const W = 1600;
const H = 900;
const SPARE = 300; // extra depth below the view, revealed as layers rise on scroll

type Point = [x: number, y: number];

/** Deterministic PRNG so the range looks the same on every render. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

/** Roughens straight slopes into a jagged, price-like line. */
function ridge(peaks: Point[], seed: number, roughness: number, passes = 4): Point[] {
  const r = rng(seed);
  let points = peaks;
  let amount = roughness;
  for (let pass = 0; pass < passes; pass++) {
    points = points.flatMap((p, i): Point[] => {
      const next = points[i + 1];
      if (!next) return [p];
      return [p, [(p[0] + next[0]) / 2, (p[1] + next[1]) / 2 + (r() - 0.5) * amount]];
    });
    amount *= 0.55;
  }
  return points;
}

const line = (points: Point[]) => "M" + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
const area = (points: Point[]) => `${line(points)}L${W} ${H + SPARE}L0 ${H + SPARE}Z`;

function heightAt(points: Point[], x: number) {
  const i = Math.max(
    1,
    points.findIndex((p) => p[0] >= x),
  );
  const [x0, y0] = points[i - 1];
  const [x1, y1] = points[i];
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
}

const far = ridge(
  [
    [0, 610],
    [170, 540],
    [330, 600],
    [520, 505],
    [700, 590],
    [900, 530],
    [1090, 600],
    [1290, 520],
    [1450, 580],
    [1600, 530],
  ],
  5,
  60,
);
const middle = ridge(
  [
    [0, 690],
    [210, 590],
    [400, 690],
    [640, 640],
    [830, 700],
    [1060, 545],
    [1230, 660],
    [1400, 600],
    [1600, 680],
  ],
  12,
  75,
);
const near = ridge(
  [
    [0, 732],
    [150, 777],
    [390, 737],
    [610, 802],
    [840, 747],
    [1100, 798],
    [1370, 722],
    [1600, 782],
  ],
  31,
  60,
);
const front = ridge(
  [
    [0, 800],
    [260, 850],
    [560, 800],
    [860, 862],
    [1180, 815],
    [1420, 845],
    [1600, 790],
  ],
  44,
  26,
);

// A candlestick chart along the near ridge: each candle opens where the last one closed.
const candles = (() => {
  const r = rng(8);
  const step = 20;
  let open = heightAt(near, 1);
  return Array.from({ length: W / step }, (_, i) => {
    const x = (i + 0.5) * step;
    const close = heightAt(near, x + step / 2 - 1) + (r() - 0.5) * 34;
    const top = Math.min(open, close);
    const bottom = Math.max(open, close, top + 3);
    const candle = {
      x,
      top,
      bottom,
      high: top - 3 - r() * r() * 26,
      low: bottom + 3 + r() * r() * 26,
      up: close < open, // y grows downward
      delay: -r() * 7,
    };
    open = close;
    return candle;
  });
})();

/** One full-screen layer. Separate layers let the browser move them without redrawing. */
function Layer({ depth, className, children }: { depth: number; className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={`${styles.layer} ${className ?? ""}`}
      data-depth={depth}
    >
      {children}
    </svg>
  );
}

function Fade({ id, from, to }: { id: string; from: string; to: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}

export function Landscape() {
  return (
    <div className={styles.scene} data-scene aria-hidden>
      <Layer depth={-0.05} className={styles.sun}>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffd9ae" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff9d6b" stopOpacity="0" />
        </radialGradient>
        <circle cx="1385" cy="520" r="330" fill="url(#glow)" />
        <circle cx="1385" cy="520" r="84" fill="#ffe3c2" />
      </Layer>
      <Layer depth={0.017}>
        <Fade id="far" from="#c4506a" to="#f29a78" />
        <path d={area(far)} fill="url(#far)" />
      </Layer>
      <Layer depth={0.045}>
        <Fade id="middle" from="#7d2a57" to="#c4506a" />
        <path d={area(middle)} fill="url(#middle)" />
      </Layer>
      {/* Hides everything but the price line until the intro's sunrise. */}
      <div className={styles.dark} />
      <Layer depth={0.045}>
        <path
          className={styles.price}
          d={line(middle)}
          pathLength={1}
          fill="none"
          stroke="#ffd2a8"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </Layer>
      <Layer depth={0.083} className={styles.near}>
        <Fade id="near" from="#4a1a45" to="#7d2a57" />
        <path d={area(near)} fill="url(#near)" />
        {candles.map((c, i) => (
          <g key={c.x} className={styles.grow} style={{ ["--i" as string]: i }}>
            <g
              className={styles.candle}
              style={{ animationDelay: `${c.delay.toFixed(2)}s` }}
              fill={c.up ? "#ffb48a" : "#e2566a"}
            >
              <rect x={c.x - 1.2} y={c.high.toFixed(1)} width="2.4" height={(c.low - c.high).toFixed(1)} />
              <rect
                x={c.x - 6.5}
                y={c.top.toFixed(1)}
                width="13"
                height={(c.bottom - c.top).toFixed(1)}
                rx="1.5"
              />
            </g>
          </g>
        ))}
      </Layer>
      <Layer depth={0.128} className={styles.front}>
        <path d={area(front)} fill="#260e30" />
      </Layer>
    </div>
  );
}
