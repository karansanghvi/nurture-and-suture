import Reveal from '../../../../components/ui/Reveal';
import ButtonLink from '../../../../components/ui/ButtonLink';
import { CLINIC } from '../../../../data/clinic';
import styles from './CtaSection.module.css';

/*
 * Home page closing banner: mint panel with a marching "stitched" border,
 * the clinic hours and the Book / Call buttons.
 * The Reveal IS the panel (no extra wrapper).
 */
export default function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className={`container ${styles.section}`}>
      <Reveal className={`tone-mint ${styles.panel}`}>
        {/* Dashed border 12px inside the panel. The dash pattern and colour are set
            in the CSS; the global .stitch class only makes the dashes march. */}
        <svg className={styles.border} aria-hidden="true" focusable="false">
          <rect className="stitch" x="0" y="0" width="100%" height="100%" rx="26" fill="none" />
        </svg>

        <div className={styles.text}>
          <h2 id="cta-title" className={`h ${styles.title}`}>
            Your family&apos;s health, <span className={styles.accent}>stitched with care.</span>
          </h2>
          <p className={styles.hours}>{`${CLINIC.hours} · Evenings by appointment`}</p>
        </div>

        <div className={`button-row ${styles.actions}`}>
          <ButtonLink to="/contact" variant="primary">
            Book appointment
          </ButtonLink>
          <ButtonLink href={CLINIC.phone.href} variant="secondary">
            Call {CLINIC.phone.display}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
