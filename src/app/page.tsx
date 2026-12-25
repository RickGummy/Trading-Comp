import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Faq } from "@/components/Faq";
import { HeroTitle } from "@/components/HeroTitle";
import { LayeredScroll } from "@/components/LayeredScroll";
import { Reveal } from "@/components/Reveal";
import styles from "./page.module.css";

// Heights (in %) of the timeline's climb, one per date.
const CLIMB = [82, 64, 66, 36, 14];

export default function Home() {
  return (
    <>
      <LayeredScroll />
      <Nav />

      <main>
        <section className={`night ${styles.hero}`}>
          <div className={`wrap ${styles.heroInner}`} data-hero>
            <p className={styles.edition} data-intro-fade>
              {site.edition}
            </p>
            <HeroTitle lines={["TAM Trading", "Competition"]} className={`display ${styles.heroTitle}`} />
            <p className={styles.details} data-intro-fade>
              <span>{site.date}</span>
              <span>{site.location}</span>
            </p>
            <Link href="/apply" className={`${styles.button} ${styles.heroButton}`} data-intro-fade>
              Apply now
            </Link>
          </div>
        </section>

        {/* Panels pin and stack, so links target the anchors, which never move. */}
        <div data-stack>
          <span id="about" />
          <section className={styles.panel} data-panel="light">
            <div className={`wrap ${styles.section}`}>
              <Reveal className={styles.about}>
                <h2 className={`display ${styles.statement}`}>
                  Two days of <em>quick thinking</em>, good games and better markets.
                </h2>
                <div className={styles.prose}>
                  {site.about.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Reveal>
              <Reveal>
                <dl className={styles.facts}>
                  {site.about.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="display">{f.value}</dt>
                      <dd>{f.label}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </section>

          <span id="games" />
          <section className={`${styles.panel} ${styles.tinted}`} data-panel="light">
            <div className={`wrap ${styles.section}`}>
              <Reveal className={styles.head}>
                <h2 className={`display ${styles.h2}`}>
                  <em>Proprietary</em> games
                </h2>
                <p>
                  TAM members design and build every game from scratch. You&rsquo;ll see them for the first
                  time when you sit down to play.
                </p>
              </Reveal>
              <Reveal className={styles.format}>
                {site.format.map((f) => (
                  <div key={f.title}>
                    <h3 className="display">{f.title}</h3>
                    <p>{f.body}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </section>
        </div>

        {/* A gap between the light sections, so the mountains show through. */}
        <section className={styles.window}>
          <div className="wrap">
            <Reveal className={`night ${styles.problem}`}>
              <h2>Warm up while you&rsquo;re here</h2>
              <p className="display">{site.problem.text}</p>
              <details>
                <summary>Show the answer</summary>
                <span className="display">{site.problem.answer}</span>
              </details>
            </Reveal>
          </div>
        </section>

        <div data-stack>
          <span id="timeline" />
          <section className={styles.panel} data-panel="light">
            <div className={`wrap ${styles.section}`}>
              <Reveal className={styles.head}>
                <h2 className={`display ${styles.h2}`}>
                  The <em>climb</em> to March
                </h2>
                <p>Applications close {site.applyDeadline}. Decisions go out a week later.</p>
              </Reveal>
              <Reveal className={styles.climb}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                  <path
                    d={`M0 94L${CLIMB.map((y, i) => `${i * 20 + 1} ${y}`).join("L")}L100 6`}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <ol>
                  {site.timeline.map((t, i) => (
                    <li
                      key={t.title}
                      style={{ ["--x" as string]: `${i * 20 + 1}%`, ["--y" as string]: `${CLIMB[i]}%` }}
                    >
                      <span className="display">{t.date}</span>
                      {t.title}
                      {"note" in t && <small>{t.note}</small>}
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </section>

          <span id="sponsors" />
          <section className={`night ${styles.panel} ${styles.sponsors}`} data-panel="night">
            <h2 className="display">Firms that have sponsored the competition</h2>
            {site.sponsors.map((row, r) => (
              <ul key={r}>
                {row.map((s, i) => (
                  <Reveal key={s.name} as="li" delay={i * 80} className={styles.sticker}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      <Image src={s.logo} alt={s.name} width={s.width} height={s.height} />
                    </a>
                  </Reveal>
                ))}
              </ul>
            ))}
            <p>
              Want to join them? <a href={`mailto:${site.email}`}>Email us about sponsoring</a>.
            </p>
          </section>

          <span id="faq" />
          <section className={styles.panel} data-panel="light">
            <div className={`wrap ${styles.section} ${styles.faq}`}>
              <Reveal>
                <h2 className={`display ${styles.h2}`}>FAQ</h2>
              </Reveal>
              <Reveal>
                <Faq items={site.faq} />
              </Reveal>
            </div>
          </section>
        </div>

        <section className={`night ${styles.closing}`} data-settle>
          <Reveal className={`wrap ${styles.closingInner}`}>
            <h2 className="display">Come trade with us.</h2>
            <Link href="/apply" className={styles.button}>
              Start your application
            </Link>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
