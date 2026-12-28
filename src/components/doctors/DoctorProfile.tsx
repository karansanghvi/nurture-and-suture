import type { Doctor, DoctorTone } from '../../data/clinic';
import { bookingFormPath } from '../../data/nav';
import ButtonLink from '../ui/ButtonLink';
import FloatCard from '../ui/FloatCard';
import { HeartIcon, PulseIcon, type IconComponent } from '../ui/icons';
import photoStyles from './cutoutPhoto.module.css';
import styles from './DoctorProfile.module.css';

interface DoctorProfileProps {
  doctor: Doctor;
  /** Photo on the right on wide screens. When the columns stack, the photo is on top either way. */
  reversed?: boolean;
}

/* Per-tone pieces that aren't just colours (colours live in the CSS). */
const TONE: Record<
  DoctorTone,
  { Icon: IconComponent; bob: string; iconClass: string; button: 'primary' | 'coral' }
> = {
  mint: { Icon: PulseIcon, bob: 'bob', iconClass: '', button: 'primary' },
  peach: { Icon: HeartIcon, bob: 'bob2', iconClass: 'beat', button: 'coral' },
};

/** "Dr. Parthiv Sanghvi" → "Dr. Parthiv" */
const shortName = (name: string) => name.split(' ').slice(0, 2).join(' ');

/**
 * Full doctor profile for the About page: arch photo with a floating card, then
 * department, name, specialty, bio, hospitals, specialties and a Book button.
 * The root carries id={slug}, so /about#<slug> lands here (Home's "Read profile").
 */
export default function DoctorProfile({ doctor, reversed = false }: DoctorProfileProps) {
  const { slug, name, specialty, department, bio, hospitals, specialistIn, floatCard, photo, photoAlt, tone } =
    doctor;
  const { Icon, bob, iconClass, button } = TONE[tone];
  const classes = [styles.profile, styles[tone], reversed && styles.reversed].filter(Boolean).join(' ');

  return (
    <article id={slug} className={classes} aria-labelledby={`${slug}-name`}>
      {/* Photo column. Positioned, so the float card can sit over the arch's edge
          (the arch itself clips its overflow). */}
      <div className={styles.photoCol}>
        <div className={styles.arch}>
          <img
            className={photoStyles.cutout}
            src={photo}
            alt={photoAlt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <FloatCard
          Icon={Icon}
          title={floatCard.title}
          subtitle={floatCard.subtitle}
          tone={tone}
          className={`${bob} ${styles.float}`}
          iconClassName={iconClass}
        />
      </div>

      <div className={styles.text}>
        <p className={`tone-${tone} ${styles.department}`}>{department}</p>
        <h3 id={`${slug}-name`} className={`h ${styles.name}`}>
          {name}
        </h3>
        <p className={styles.specialty}>{specialty}</p>
        <p className={styles.bio}>{bio}</p>

        {/* Each list is named by its label, so it's announced as e.g.
            "Attached to, list, 4 items". role="list": Safari drops list
            semantics when list-style is none. */}
        <div>
          <p id={`${slug}-hospitals`} className={styles.label}>
            Attached to
          </p>
          <ul role="list" aria-labelledby={`${slug}-hospitals`} className={styles.chips}>
            {hospitals.map((hospital) => (
              <li key={hospital} className={styles.chip}>
                {hospital}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p id={`${slug}-specialist`} className={styles.label}>
            Specialist in
          </p>
          <ul role="list" aria-labelledby={`${slug}-specialist`} className={styles.checks}>
            {specialistIn.map((item) => (
              <li key={item} className={styles.check}>
                <span className={styles.tick} aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ButtonLink to={bookingFormPath({ doctor: slug })} variant={button} className={styles.book}>
          Book with {shortName(name)} <span className="arr" aria-hidden="true">→</span>
        </ButtonLink>
      </div>
    </article>
  );
}
