import ButtonLink from '../../../../components/ui/ButtonLink';
import styles from './Hero.module.css';
import { ROTATING_WORDS } from './heroData';
import { CLINIC, CLINIC_FACTS } from '../../../../data/clinic';
import { bookingFormPath } from '../../../../data/nav';
import HeroVisual from './HeroVisual';
import Reveal from '../../../../components/ui/Reveal';
import { CalendarCheckIcon } from '../../../../components/ui/icons';
import PillBadge from '../../../../components/ui/PillBadge';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          {/* The text blocks render straight away (no Reveal): they're the first thing
              on screen, so fading them in would only delay the main content. */}

          {/* 1. Badge */}
          <PillBadge tag={CLINIC_FACTS.certification} tone="peach" className={styles.badge}>
            {CLINIC.subtitle} · {CLINIC.address.area}
          </PillBadge>

          {/* 2. Headline + stitch line (grouped, so the line stays tucked under) */}
          <div>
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
              for patients.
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
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="14 14"
              />
            </svg>
          </div>

          {/* 3. Lead paragraph */}
          <p className={styles.lead}>
            From key-hole surgery to your baby's first vaccine, a senior surgeon and a
            senior paediatrician care for your whole family under one roof.
          </p>

          {/* 4. Buttons */}
          <div className={`button-row ${styles.actions}`}>
            <ButtonLink
              to={bookingFormPath()}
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
        </div>

        {/* Right column: Reveal *is* the .visual flex item (no extra wrapper) */}
        <Reveal delay={250} className={styles.visual}>
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}