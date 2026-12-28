import ButtonLink from '../../../../components/ui/ButtonLink';
import PillBadge from '../../../../components/ui/PillBadge';
import { CLINIC, DOCTORS } from '../../../../data/clinic';
import { bookingFormPath } from '../../../../data/nav';
import styles from './AboutHero.module.css';

const [surgeon, paediatrician] = DOCTORS;

/*
 * About page hero: centred badge, headline, stitch line, intro and buttons. No image.
 * No Reveal: it's the first thing on screen, so fading it in would only delay it.
 */
export default function AboutHero() {
  return (
    <section aria-labelledby="about-title" className={`container ${styles.hero}`}>
      <PillBadge tag="About us" tone="mint">
        {CLINIC.name} Clinic · {CLINIC.address.area}
      </PillBadge>

      <h1 id="about-title" className={`h ${styles.title}`}>
        Two specialists. <span className={styles.teal}>One family</span> clinic
        <span className={styles.coral}>.</span>
      </h1>

      {/* Same as the Home hero's: stroke colour in the CSS, 14 + 14 dashes so the
          global .stitch march (28px) loops without a jump. */}
      <svg className={styles.stitchLine} width="260" height="14" viewBox="0 0 260 14" aria-hidden="true">
        <path
          className="stitch"
          d="M2 7 H258"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="14 14"
        />
      </svg>

      <p className={styles.lead}>
        {CLINIC.name} is run by {surgeon.name}, a general, GI and laparoscopic surgeon, and{' '}
        {paediatrician.name}, a newborn, child and adolescent specialist. The clinic is fully
        equipped with up-to-date technology, so whether you come in for a consultation, a
        dressing or a vaccination, you&apos;re in experienced hands.
      </p>

      <div className={`button-row ${styles.actions}`}>
        <ButtonLink to={bookingFormPath()} variant="primary" size="lg" className="pulse">
          Book appointment
        </ButtonLink>
        {/* `to`, not href: goes through the router, so Layout scrolls smoothly to #doctors */}
        <ButtonLink to="#doctors" variant="secondary" size="lg">
          Meet the doctors <span className="arr" aria-hidden="true">→</span>
        </ButtonLink>
      </div>
    </section>
  );
}
