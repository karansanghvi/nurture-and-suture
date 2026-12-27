import type { IconComponent } from '../../components/ui/icons';
import type { SocialWorkItem, SocialWorkSlug } from '../../data/socialWork';
import { SOCIAL_WORK_PHOTOS, SOCIAL_WORK_PHOTO_SIZE } from '../../data/socialWorkPhotos';
import styles from './SocialWorkCard.module.css';

interface SocialWorkCardProps {
  item: SocialWorkItem & { slug: SocialWorkSlug };
  /** Tag pill colours: mint (MR campaign) or peach (donations) */
  tone: 'mint' | 'peach';
  /** Shown on a tinted panel when the item has no photo */
  Icon: IconComponent;
  /** drive: school drive cards. donation: slightly looser text. */
  variant: 'drive' | 'donation';
}

/*
 * Photo card for a school drive or a donation: photo (or tinted panel + icon), tag,
 * title (h3) and text. Hover lift: global .lift. Not a link, so the photo keeps its
 * manifest alt text (it shows more than the title says).
 */
export default function SocialWorkCard({ item, tone, Icon, variant }: SocialWorkCardProps) {
  const photo = SOCIAL_WORK_PHOTOS[item.slug];

  return (
    <article className={`lift ${styles.card} ${styles[variant]}`}>
      <div className={`tone-${tone} ${styles[tone]} ${styles.media}`}>
        {photo ? (
          <img
            className={styles.photo}
            src={photo.src}
            alt={photo.alt}
            width={SOCIAL_WORK_PHOTO_SIZE.width}
            height={SOCIAL_WORK_PHOTO_SIZE.height}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <Icon size={32} />
        )}
      </div>

      <div className={styles.body}>
        <span className={`tone-${tone} ${styles[tone]} ${styles.tag}`}>{item.tag}</span>
        <h3 className={`h ${styles.title}`}>{item.title}</h3>
        <p className={styles.text}>{item.text}</p>
      </div>
    </article>
  );
}
