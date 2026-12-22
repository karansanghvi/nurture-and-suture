import ButtonLink from '../../../../components/ui/ButtonLink';
import styles from './Hero.module.css';
import { ROTATING_WORDS } from './heroData';
import { CLINIC } from '../../../../data/clinic';
import HeroVisual from './HeroVisual';
import Reveal from '../../../../components/ui/Reveal';
import { CalendarCheckIcon } from '../../../../components/ui/icons';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          {/* 1. Badge */}
          <Reveal>
            <p className={styles.badge}>
              <span className={styles.badgeTag}>ISO 9001:2015</span>
              Surgical &amp; Paediatric Clinic · Vile Parle (W), Mumbai
            </p>
          </Reveal>

          {/* 2. Headline + stitch line (together, so the line stays tucked under) */}
          <Reveal delay={100}>
            <h1 id="hero-title" className={`h ${styles.title}`}>
              Trusted
              <span className="sr-only"> surgical and paediatric care</span>
              <br />
              <span className={styles.wordWindow} aria-hidden="true">
                <span className={`words ${styles.track}`}>
                  {ROTATING_WORDS.map((word, i) => (
                    <span key={i} className={`${styles.word} ${styles[word.accent]}`}>
                      {word.text}
                    </span>
                  ))}
                </span>
              </span>
              <br />
              for every age.
            </h1>

            <svg
              className={styles.stitchLine}
              width="280"
              height="14"
              viewBox="0 0 280 14"
              aria-hidden="true"
            >
              <path
                className="stitch"
                d="M2 7 H278"
                stroke="var(--coral)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="14 14"
              />
            </svg>
          </Reveal>

          {/* 3. Lead paragraph */}
          <Reveal delay={200}>
            <p className={styles.lead}>
              From key-hole surgery to your baby's first vaccine, a senior surgeon and a
              senior paediatrician care for your whole family under one roof.
            </p>
          </Reveal>

          {/* 4. Buttons */}
          <Reveal delay={300}>
            <div className={styles.actions}>
              <ButtonLink
                to="/contact"
                variant="primary"
                size="lg"
                icon={<CalendarCheckIcon size={18} />}
                className="pulse"
              >
                Book appointment
              </ButtonLink>

              <ButtonLink href={CLINIC.phone.href} variant="secondary" size="lg">
                Call {CLINIC.phone.display}
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* Right column: Reveal *is* the .visual flex item (no extra wrapper) */}
        <Reveal delay={250} className={styles.visual}>
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}