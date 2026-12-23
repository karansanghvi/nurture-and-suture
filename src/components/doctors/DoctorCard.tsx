import { Link } from 'react-router-dom';
import type { Doctor } from '../../data/clinic';
import styles from './DoctorCard.module.css';
import photoStyles from './cutoutPhoto.module.css';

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
 * specialty and a profile link.
 * Used on the Home page (the About page has the fuller DoctorProfile).
 */
export default function DoctorCard({ doctor, tilt = 'none' }: DoctorCardProps) {
  const { slug, name, specialty, since, photo, photoAlt, tone } = doctor;
  const classes = [styles.card, styles[tone], TILT_CLASS[tilt]].filter(Boolean).join(' ');

  return (
    <article className={classes}>
      {/* The panel reserves the space (aspect-ratio), so the img needs no width/height. */}
      <div className={`tone-${tone} ${styles.photoPanel}`}>
        <img className={photoStyles.cutout} src={photo} alt={photoAlt} loading="lazy" decoding="async" />
      </div>

      <div className={styles.body}>
        <div className={styles.top}>
          <h3 className={`h ${styles.name}`}>{name}</h3>
          <span className={`tone-${tone} ${styles.since}`}>Since {since}</span>
        </div>

        <p className={styles.specialty}>{specialty}</p>

        {/* Opens the About page at this doctor's profile (Layout scrolls to the #hash). */}
        <Link to={`/about#${slug}`} className={styles.link}>
          Read profile<span className="sr-only"> of {name}</span>{' '}
          {/* Decorative: hidden so screen readers don't say "right arrow" */}
          <span className="arr" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
