import Reveal from '../../../../components/ui/Reveal';
import { HOSPITALS, MEDIA_CHANNELS } from '../../../../data/clinic';
import styles from './AffiliationsMedia.module.css';

/*
 * Two cards side by side: hospital affiliations (teal) and media appearances (white).
 * Each card is its own <section> with an h2: they're top-level parts of the page,
 * not sub-parts of the doctors section.
 */
export default function AffiliationsMedia() {
  return (
    <div className={`container ${styles.wrap}`}>
      <Reveal as="section" aria-labelledby="affiliations-title" className={`${styles.card} ${styles.teal}`}>
        <p className={styles.eyebrow}>Hospital affiliations</p>
        <h2 id="affiliations-title" className={`h ${styles.title}`}>
          Trusted by Mumbai&apos;s leading hospitals
        </h2>
        <ul role="list" className={styles.tiles}>
          {HOSPITALS.map((hospital) => (
            <li key={hospital} className={`h ${styles.tile}`}>
              {hospital}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" aria-labelledby="media-title" delay={120} className={`${styles.card} ${styles.white}`}>
        <p className={styles.eyebrow}>In the media</p>
        <h2 id="media-title" className={`h ${styles.title}`}>
          Trusted voices on national TV
        </h2>
        <p className={styles.text}>
          Both doctors have appeared on national news channels to talk about COVID-19 and how
          families can protect themselves.
        </p>
        <ul role="list" className={styles.tiles}>
          {MEDIA_CHANNELS.map((channel) => (
            <li key={channel} className={`h ${styles.tile}`}>
              {channel}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
