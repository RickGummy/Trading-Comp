import Link from "next/link";
import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/Reveal";
import { Meadow, type Plant } from "@/components/flora/Meadow";
import { Cosmos } from "@/components/flora/Flowers";
import styles from "./page.module.css";

const heroMeadow: Plant[] = [
  { kind: "Grass", x: 1.5, h: 150 },
  { kind: "Tulip", x: 5, h: 300, tilt: -4 },
  { kind: "Daisy", x: 10, h: 400 },
  { kind: "Grass", x: 13, h: 130, flip: true },
  { kind: "Sprig", x: 16, h: 290, tilt: 5 },
  { kind: "Cosmos", x: 21, h: 230, tilt: -3 },
  { kind: "Daisy", x: 26, h: 170, flip: true, tilt: 6 },
  { kind: "Grass", x: 30, h: 90 },
  { kind: "Grass", x: 70, h: 100, flip: true },
  { kind: "Sprig", x: 74, h: 200, tilt: -6 },
  { kind: "Cosmos", x: 79, h: 330, flip: true, tilt: 3 },
  { kind: "Grass", x: 83, h: 140 },
  { kind: "Daisy", x: 87, h: 300, flip: true },
  { kind: "Tulip", x: 93, h: 380, tilt: 4 },
  { kind: "Grass", x: 98, h: 160, flip: true },
];

const ctaMeadow: Plant[] = [
  { kind: "Daisy", x: 5, h: 260 },
  { kind: "Grass", x: 9, h: 110 },
  { kind: "Sprig", x: 13, h: 210, tilt: 4 },
  { kind: "Cosmos", x: 18, h: 150, tilt: -5 },
  { kind: "Daisy", x: 83, h: 170, flip: true, tilt: 5 },
  { kind: "Tulip", x: 88, h: 270, flip: true },
  { kind: "Grass", x: 92, h: 100, flip: true },
  { kind: "Cosmos", x: 96, h: 220, tilt: -4 },
];

export default function Home() {
  return (
    <>
      <Nav />

      {/* ---------- Hero ---------- */}
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroInner}`}>
          <p className={`eyebrow ${styles.heroEyebrow}`}>
            {site.club} presents
          </p>
          <h1 className={`display ${styles.heroTitle}`}>
            <span>The</span> <em>Trading</em>
            <br />
            Competition
          </h1>
          <div className={styles.heroMeta}>
            <span>{site.tagline}</span>
            <span>
              {site.date} · {site.location}
            </span>
          </div>
          <div className={styles.heroActions}>
            <Link href="/apply" className={styles.btnPrimary}>
              Apply now
            </Link>
            <Link href="/#about" className={styles.btnGhost}>
              Learn more
            </Link>
          </div>
        </div>
        <Meadow plants={heroMeadow} fluid />
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className={styles.sheet}>
        <div className={`wrap ${styles.about}`}>
          <Reveal className={styles.aboutText}>
            <p className="eyebrow">About</p>
            <h2 className={`display ${styles.h2}`}>
              Two days of <em>quick thinking</em>, good games, and better
              markets.
            </h2>
            {site.about.body.map((p) => (
              <p key={p} className={styles.body}>
                {p}
              </p>
            ))}
            <dl className={styles.stats}>
              {site.about.stats.map((s) => (
                <div key={s.label}>
                  <dt className="display">{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={150} className={styles.specimenWrap}>
            <figure className={styles.specimen}>
              <span className={styles.tape} aria-hidden />
              <Cosmos className={styles.specimenArt} />
              <figcaption>
                <span>No. 01</span>
                <em>{site.season.toLowerCase()}</em>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ---------- Format ---------- */}
      <section id="format" className={styles.section}>
        <div className="wrap">
          <Reveal className={styles.sectionHead}>
            <p className="eyebrow">Format</p>
            <h2 className={`display ${styles.h2}`}>
              How the <em>weekend</em> works
            </h2>
          </Reveal>
          <ol className={styles.cards}>
            {site.format.map((f, i) => (
              <Reveal key={f.n} as="li" delay={i * 90} className={styles.card}>
                <span className={styles.cardNum}>{f.n}</span>
                <h3 className="display">{f.title}</h3>
                <p>{f.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Timeline ---------- */}
      <section id="timeline" className={`${styles.section} ${styles.tinted}`}>
        <div className={`wrap ${styles.split}`}>
          <Reveal className={styles.sectionHead}>
            <p className="eyebrow">Timeline</p>
            <h2 className={`display ${styles.h2}`}>
              Mark your <em>calendar</em>
            </h2>
            <p className={styles.body}>
              Applications close {site.applyDeadline}. Decisions go out a week
              later.
            </p>
          </Reveal>
          <ol className={styles.timeline}>
            {site.timeline.map((t, i) => (
              <Reveal key={t.title} as="li" delay={i * 80}>
                <span className={`display ${styles.tlDate}`}>{t.date}</span>
                <span className={styles.tlTitle}>
                  {t.title}
                  {"note" in t && <small>{t.note}</small>}
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className={styles.section}>
        <div className={`wrap ${styles.split}`}>
          <Reveal className={styles.sectionHead}>
            <p className="eyebrow">FAQ</p>
            <h2 className={`display ${styles.h2}`}>
              Good <em>questions</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={site.faq} />
          </Reveal>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className={styles.cta}>
        <Reveal className={`wrap ${styles.ctaInner}`}>
          <h2 className={`display ${styles.ctaTitle}`}>
            Come <em>trade</em> with us.
          </h2>
          <p className={styles.body}>
            Applications close {site.applyDeadline}.
          </p>
          <Link href="/apply" className={styles.btnPrimary}>
            Start your application
          </Link>
        </Reveal>
        <Meadow plants={ctaMeadow} />
      </section>

      <Footer />
    </>
  );
}
