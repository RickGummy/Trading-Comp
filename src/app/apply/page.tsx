import type { Metadata } from "next";
import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Meadow, type Plant } from "@/components/flora/Meadow";
import { ApplyFlow } from "./ApplyFlow";
import styles from "./apply.module.css";

export const metadata: Metadata = {
  title: `Apply · ${site.name}`,
};

const plants: Plant[] = [
  { kind: "Tulip", x: 4, h: 220, tilt: -3 },
  { kind: "Grass", x: 8, h: 100 },
  { kind: "Daisy", x: 12, h: 170 },
  { kind: "Sprig", x: 89, h: 200, flip: true },
  { kind: "Cosmos", x: 94, h: 240, tilt: 3 },
];

export default function ApplyPage() {
  return (
    <>
      <Nav minimal />
      <main className={styles.page}>
        <div className={`wrap ${styles.inner}`}>
          <ApplyFlow />
        </div>
        <Meadow plants={plants} className={styles.meadow} fluid />
      </main>
    </>
  );
}
