import { flowers, type FlowerName } from "./Flowers";
import { theme } from "@/content/theme";
import styles from "./Meadow.module.css";

export type Plant = {
  kind: FlowerName;
  /** horizontal position, % of container */
  x: number;
  /** rendered height in px */
  h: number;
  /** sway animation delay, seconds */
  delay?: number;
  flip?: boolean;
  tilt?: number;
};

type Props = {
  plants: Plant[];
  className?: string;
  /** Scale plants with viewport height: `h` is treated as px at an 800px-tall screen. */
  fluid?: boolean;
};

/** A row of flowers planted along the bottom edge of its container. */
export function Meadow({ plants, className, fluid = false }: Props) {
  if (theme.backdrop === "blur") return <BlurField className={className} />;

  return (
    <div className={`${styles.meadow} ${className ?? ""}`} aria-hidden>
      {plants.map((p, i) => {
        const F = flowers[p.kind];
        return (
          <div
            key={i}
            className={styles.plant}
            style={{
              left: `${p.x}%`,
              height: fluid ? `clamp(${p.h * 0.7}px, ${p.h / 8}svh, ${p.h * 1.6}px)` : p.h,
              animationDelay: `${p.delay ?? i * -1.3}s`,
              ["--tilt" as string]: `${p.tilt ?? 0}deg`,
              ["--flip" as string]: p.flip ? -1 : 1,
            }}
          >
            <F className={styles.svg} />
          </div>
        );
      })}
    </div>
  );
}

function BlurField({ className }: { className?: string }) {
  return (
    <div className={`${styles.blur} ${className ?? ""}`} aria-hidden>
      <span style={{ left: "6%", bottom: "-10%", background: "var(--blush)" }} />
      <span style={{ left: "22%", bottom: "8%", background: "var(--butter)", width: 160, height: 160 }} />
      <span style={{ left: "70%", bottom: "-6%", background: "var(--sky)" }} />
      <span style={{ left: "86%", bottom: "14%", background: "var(--blush)", width: 140, height: 140 }} />
      <span style={{ left: "44%", bottom: "-18%", background: "var(--moss)", opacity: 0.25 }} />
    </div>
  );
}
