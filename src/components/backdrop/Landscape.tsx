import styles from "./Landscape.module.css";

// A mountain range drawn like price charts, with candlesticks for trees.
const W = 1600;
const H = 900;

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
const area = (points: Point[]) => `${line(points)}L${W} ${H}L0 ${H}Z`;

function heightAt(points: Point[], x: number) {
  const i = Math.max(1, points.findIndex((p) => p[0] >= x));
  const [x0, y0] = points[i - 1];
  const [x1, y1] = points[i];
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
}

const far = ridge([[0, 610], [170, 540], [330, 600], [520, 505], [700, 590], [900, 530], [1090, 600], [1290, 520], [1450, 580], [1600, 530]], 5, 60);
const middle = ridge([[0, 690], [210, 590], [400, 690], [640, 640], [830, 700], [1060, 545], [1230, 660], [1400, 600], [1600, 680]], 12, 75);
const near = ridge([[0, 700], [150, 745], [390, 650], [610, 770], [840, 715], [1100, 780], [1370, 690], [1600, 750]], 31, 60);
const front = ridge([[0, 800], [260, 850], [560, 800], [860, 862], [1180, 815], [1420, 845], [1600, 790]], 44, 26);

const candles = (() => {
  const r = rng(77);
  return Array.from({ length: 62 }, (_, i) => {
    const x = 12 + i * 26 + (r() - 0.5) * 8;
    const body = 14 + r() * 44;
    return {
      x,
      base: heightAt(front, x) + 6,
      body,
      wick: 8 + r() * 20,
      up: r() > 0.42,
      delay: -r() * 7,
    };
  });
})();

export function Landscape() {
  return (
    <div className={styles.scene} aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b1038" />
            <stop offset="0.28" stopColor="#67204f" />
            <stop offset="0.5" stopColor="#b23c5c" />
            <stop offset="0.66" stopColor="#ec7555" />
            <stop offset="0.8" stopColor="#ffc193" />
          </linearGradient>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#ffd9ae" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ff9d6b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c4506a" />
            <stop offset="1" stopColor="#f29a78" />
          </linearGradient>
          <linearGradient id="middle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7d2a57" />
            <stop offset="1" stopColor="#c4506a" />
          </linearGradient>
          <linearGradient id="near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a1a45" />
            <stop offset="1" stopColor="#7d2a57" />
          </linearGradient>
        </defs>

        <rect width={W} height={H} fill="url(#sky)" />
        <g className={styles.sun}>
          <circle cx="1385" cy="520" r="330" fill="url(#glow)" />
          <circle cx="1385" cy="520" r="84" fill="#ffe3c2" />
        </g>

        <path d={area(far)} fill="url(#far)" />
        <path d={area(middle)} fill="url(#middle)" />
        {/* Hides everything but the price line until the intro's sunrise. */}
        <rect className={styles.dark} width={W} height={H} fill="#1b0823" />
        <path className={styles.price} d={line(middle)} pathLength={1} fill="none" stroke="#ffd2a8" strokeWidth="2.5" strokeLinejoin="round" />
        <path className={styles.near} d={area(near)} fill="url(#near)" />

        {candles.map((c, i) => (
          <g key={c.x} className={styles.grow} style={{ ["--i" as string]: i }}>
            <g className={styles.candle} style={{ animationDelay: `${c.delay.toFixed(2)}s` }} fill={c.up ? "#ffb48a" : "#d9485a"}>
              <rect x={(c.x - 1).toFixed(1)} y={(c.base - c.body - c.wick).toFixed(1)} width="2" height={(c.body + c.wick).toFixed(1)} />
              <rect x={(c.x - 5.5).toFixed(1)} y={(c.base - c.body - 6).toFixed(1)} width="11" height={c.body.toFixed(1)} rx="1.5" />
            </g>
          </g>
        ))}
        <path className={styles.front} d={area(front)} fill="#260e30" />
      </svg>
    </div>
  );
}
