import { getProgramCategory, type ProgramCategory, type ProgramSlug } from '../../../../data/programs';
import { PROGRAM_PHOTOS, PROGRAM_PHOTO_SIZE } from '../../../../data/programPhotos';
import tone from '../../programTone.module.css';
import styles from './ProgramCard.module.css';

interface ProgramCardProps {
  slug: ProgramSlug;
  title: string;
  category: ProgramCategory;
  onOpen: (slug: ProgramSlug) => void;
}

/*
 * One program in the grid. A button, not a link: it opens the details dialog
 * (the URL still changes to ?program=<slug>, so the dialog can be linked to).
 * Its name is the title; the category pill is read after it as the description.
 * data-program lets the page find the card again to put focus back on it.
 */
export default function ProgramCard({ slug, title, category, onOpen }: ProgramCardProps) {
  const { label, tone: categoryTone, Icon } = getProgramCategory(category);
  const photo = PROGRAM_PHOTOS[slug];
  const titleId = `program-${slug}-title`;
  const categoryId = `program-${slug}-category`;

  return (
    <button
      type="button"
      className={`lift ${styles.card}`}
      aria-haspopup="dialog"
      aria-labelledby={titleId}
      aria-describedby={categoryId}
      data-program={slug}
      onClick={() => onOpen(slug)}
    >
      <span className={`tone-${categoryTone} ${tone[categoryTone]} ${styles.media}`}>
        {/* alt="": the title below already names the program. */}
        {photo ? (
          <img
            className={styles.photo}
            src={photo.src}
            alt=""
            width={PROGRAM_PHOTO_SIZE.width}
            height={PROGRAM_PHOTO_SIZE.height}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <Icon size={28} />
        )}
      </span>

      <span className={styles.body}>
        <span id={categoryId} className={`tone-${categoryTone} ${tone[categoryTone]} ${styles.pill}`}>
          {label}
        </span>
        <span id={titleId} className={`h ${styles.title}`}>
          {title}
        </span>
      </span>
    </button>
  );
}
