import Reveal from '../../../../components/ui/Reveal';
import { MR_CAMPAIGN } from '../../../../data/socialWork';
import { SOCIAL_WORK_PHOTOS, SOCIAL_WORK_PHOTO_SIZE } from '../../../../data/socialWorkPhotos';
import SectionHead from '../../SectionHead';
import SocialWorkCard from '../../SocialWorkCard';
import anchor from '../../sectionAnchor.module.css';
import card from '../../SocialWorkCard.module.css';
import styles from './VaccinesSection.module.css';

/*
 * MR vaccine campaign: heading row, the clinic centre as a wide featured card, then the
 * school drives. id="vaccines" is the target of the hero jump link and Home's MR card.
 */
export default function VaccinesSection() {
  const { featured, schoolDrives, Icon } = MR_CAMPAIGN;
  const featuredPhoto = SOCIAL_WORK_PHOTOS[featured.slug];

  return (
    <section
      id="vaccines"
      aria-labelledby="vaccines-title"
      className={`container ${styles.section} ${anchor.anchor}`}
    >
      <SectionHead
        titleId="vaccines-title"
        title={
          <>
            MR vaccine <span className={styles.accent}>campaign</span>
          </>
        }
        text="Protecting children against measles and rubella, at the clinic and in Vile Parle's schools."
      />

      {/* Reveal is the wrapper; the article inside does the hover lift (one transform each). */}
      <Reveal>
        <article className={`lift ${styles.featured}`}>
          <div className={`tone-mint ${card.mint} ${styles.featuredMedia}`}>
            {featuredPhoto ? (
              <img
                className={styles.featuredPhoto}
                src={featuredPhoto.src}
                alt={featuredPhoto.alt}
                width={SOCIAL_WORK_PHOTO_SIZE.width}
                height={SOCIAL_WORK_PHOTO_SIZE.height}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <Icon size={48} />
            )}
          </div>
          <div className={styles.featuredBody}>
            <span className={`tone-mint ${card.mint} ${card.tag}`}>{featured.tag}</span>
            <h3 className={`h ${styles.featuredTitle}`}>{featured.title}</h3>
            <p className={styles.featuredText}>{featured.text}</p>
          </div>
        </article>
      </Reveal>

      {/* role="list": Safari drops list semantics when list-style is none. */}
      <ul role="list" className={styles.drives}>
        {schoolDrives.map((item, i) => (
          <Reveal as="li" key={item.slug} delay={i * 80} className={styles.cell}>
            <SocialWorkCard item={item} tone="mint" Icon={Icon} variant="drive" />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
