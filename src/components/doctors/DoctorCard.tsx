import { Link } from 'react-router-dom';
import type { Doctor } from '../../data/clinic';
import styles from './DoctorCard.module.css';

interface DoctorCardProps {
  doctor: Doctor;
  /** Resting lean of the card. Hover / keyboard focus straightens it. */
  tilt?: 'left' | 'right' | 'none';
}

const TILT_CLASS = {
  left: styles.tiltLeft,
  right: styles.tiltRight,
  none: '',
};

/**
 * Doctor profile card: cutout photo on a coloured panel, name, "since" pill,
 * specialty, hospital affiliations and a profile link.
 * Used on the Home page; the About page will reuse it.
 */
export default function DoctorCard({ doctor, tilt = 'none' }: DoctorCardProps) {
  const { name, specialty, since, affiliations, photo, photoAlt, tone } = doctor;
  const classes = [styles.card, styles[tone], TILT_CLASS[tilt]].filter(Boolean).join(' ');

  return (
    <article className={classes}>
      {/* No width/height attributes: aspect-ratio in the CSS reserves the space. */}
      <img className={styles.photo} src={photo} alt={photoAlt} loading="lazy" decoding="async" />

      <div className={styles.body}>
        <div className={styles.top}>
          <h3 className={`h ${styles.name}`}>{name}</h3>
          <span className={styles.since}>Since {since}</span>
        </div>

        <p className={styles.specialty}>{specialty}</p>

        <ul className={styles.affiliations} aria-label="Hospital affiliations">
          {affiliations.map((place) => (
            <li key={place}>{place}</li>
          ))}
        </ul>

        <Link to="/about" className={styles.link}>
          Read profile<span className="sr-only"> of {name}</span>{' '}
          {/* Decorative: hidden so screen readers don't say "right arrow" */}
          <span className="arr" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
