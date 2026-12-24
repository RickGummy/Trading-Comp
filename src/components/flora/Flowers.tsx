// Hand-drawn line-art flowers. Each is a self-contained SVG with its stem
// rooted at the bottom-center of the viewBox, so they can be "planted" in a row.

import type { SVGProps } from "react";

type FlowerProps = SVGProps<SVGSVGElement>;

const stroke = {
  stroke: "var(--ink)",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

/* Slightly irregular petal — not a perfect ellipse on purpose */
const petal = "M0 0 C -6 -5, -7 -19, -1 -27 C 1 -28, 3 -27, 5 -22 C 8 -14, 5 -4, 0 0 Z";

export function Daisy(props: FlowerProps) {
  const angles = [0, 38, 77, 118, 158, 197, 238, 279, 320];
  return (
    <svg viewBox="0 0 100 220" fill="none" aria-hidden {...props}>
      <path d="M50 214 C 47 170, 54 130, 50 78" {...stroke} />
      <path
        d="M50 150 C 36 142, 26 130, 24 116 C 38 118, 48 130, 50 150 Z"
        fill="var(--moss)"
        fillOpacity={0.18}
        {...stroke}
      />
      <path d="M50 150 C 42 138, 32 126, 26 118" {...stroke} strokeWidth={0.9} />
      <g transform="translate(50 52)">
        {angles.map((a, i) => (
          <path
            key={a}
            d={petal}
            transform={`rotate(${a}) scale(${i % 3 === 0 ? 1.06 : i % 2 ? 0.94 : 1})`}
            fill="var(--paper)"
            {...stroke}
          />
        ))}
        <circle r="8" fill="var(--butter)" {...stroke} />
        <circle cx="-2" cy="-2" r="1" fill="var(--ink)" />
        <circle cx="2.5" cy="1" r="0.8" fill="var(--ink)" />
        <circle cx="-1" cy="3" r="0.8" fill="var(--ink)" />
      </g>
    </svg>
  );
}

export function Tulip(props: FlowerProps) {
  return (
    <svg viewBox="0 0 100 220" fill="none" aria-hidden {...props}>
      <path d="M50 214 C 53 176, 46 132, 50 92" {...stroke} />
      <path
        d="M50 200 C 30 186, 22 160, 26 130 C 40 146, 48 170, 50 200 Z"
        fill="var(--moss)"
        fillOpacity={0.22}
        {...stroke}
      />
      <path
        d="M51 180 C 66 168, 74 150, 72 128 C 60 140, 53 158, 51 180 Z"
        fill="var(--moss)"
        fillOpacity={0.14}
        {...stroke}
      />
      <path
        d="M50 94 C 34 92, 28 74, 31 52 C 37 60, 42 62, 44 50 C 46 60, 50 60, 50 46 C 52 60, 56 60, 58 50 C 60 62, 65 60, 70 52 C 72 74, 66 92, 50 94 Z"
        fill="var(--blush)"
        fillOpacity={0.75}
        {...stroke}
      />
      <path d="M50 92 C 47 80, 47 66, 50 58" {...stroke} strokeWidth={0.8} />
    </svg>
  );
}

export function Cosmos(props: FlowerProps) {
  const angles = [10, 55, 100, 145, 190, 235, 280, 325];
  const p = "M0 0 C -8 -6, -10 -18, -6 -26 L -3 -23 L 0 -27 L 3 -23 L 6 -26 C 10 -18, 8 -6, 0 0 Z";
  return (
    <svg viewBox="0 0 100 220" fill="none" aria-hidden {...props}>
      <path d="M50 214 C 44 180, 58 140, 52 70" {...stroke} />
      <path d="M50 160 C 60 150, 64 140, 72 136" {...stroke} />
      <path d="M62 146 C 66 152, 72 150, 76 146" {...stroke} strokeWidth={0.9} />
      <path d="M48 190 C 38 184, 34 176, 28 174" {...stroke} />
      <g transform="translate(52 48)">
        {angles.map((a) => (
          <path
            key={a}
            d={p}
            transform={`rotate(${a})`}
            fill="var(--blush)"
            fillOpacity={0.45}
            {...stroke}
          />
        ))}
        <circle r="6" fill="var(--butter)" {...stroke} />
      </g>
    </svg>
  );
}

export function Sprig(props: FlowerProps) {
  const buds = [
    [50, 40],
    [44, 56],
    [56, 70],
    [44, 86],
    [56, 102],
    [45, 120],
  ];
  return (
    <svg viewBox="0 0 100 220" fill="none" aria-hidden {...props}>
      <path d="M50 214 C 48 170, 52 110, 50 34" {...stroke} />
      {buds.map(([x, y], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx={4.2}
          ry={7}
          transform={`rotate(${x < 50 ? -28 : 28} ${x} ${y})`}
          fill="var(--sky)"
          fillOpacity={0.7}
          {...stroke}
        />
      ))}
      <path
        d="M50 170 C 64 162, 72 150, 74 138 C 62 140, 53 152, 50 170 Z"
        fill="var(--moss)"
        fillOpacity={0.18}
        {...stroke}
      />
    </svg>
  );
}

export function Grass(props: FlowerProps) {
  return (
    <svg viewBox="0 0 100 220" fill="none" aria-hidden {...props}>
      <path d="M50 214 C 48 190, 40 170, 30 150" {...stroke} />
      <path d="M52 214 C 54 186, 58 166, 66 140" {...stroke} />
      <path d="M50 214 C 50 196, 52 180, 50 162" {...stroke} />
    </svg>
  );
}

export function Bloom(props: FlowerProps) {
  // Small five-petal flower head, no stem — for scattering.
  const angles = [0, 72, 144, 216, 288];
  return (
    <svg viewBox="-20 -20 40 40" fill="none" aria-hidden {...props}>
      {angles.map((a) => (
        <path
          key={a}
          d="M0 0 C -6 -4, -6 -13, 0 -15 C 6 -13, 6 -4, 0 0 Z"
          transform={`rotate(${a})`}
          fill="var(--blush)"
          fillOpacity={0.5}
          {...stroke}
        />
      ))}
      <circle r="3" fill="var(--butter)" {...stroke} />
    </svg>
  );
}

export const flowers = { Daisy, Tulip, Cosmos, Sprig, Grass, Bloom };
export type FlowerName = keyof typeof flowers;
