import { Link } from 'react-router-dom';
import PillBadge from '../../../../components/ui/PillBadge';
import { SERVICES, doctorForCategory, servicesByCategory } from '../../../../data/services';
import { JUMP_CARDS } from './heroData';
import styles from './ServicesHero.module.css';

/*
 * Services page hero: badge, headline, stitch line and intro on the left; two cards
 * on the right that jump to the surgical / paediatric lists.
 * No Reveal: it's the first thing on screen, so fading it in would only delay it.
 */
export default function ServicesHero() {
  return (
    <section aria-labelledby="services-title" className={`container ${styles.hero}`}>
      <div className={styles.copy}>
        <PillBadge tag="Services" tone="mint" className={styles.badge}>
          {SERVICES.length} surgical &amp; paediatric services
        </PillBadge>

        <h1 id="services-title" className={`h ${styles.title}`}>
          Care for every
          <br />
          <span className={styles.teal}>stage of life</span>
          <span className={styles.coral}>.</span>
        </h1>

        {/* Same stitch line as the Home and About heroes: 14 + 14 dashes so the
            global .stitch march (28px) loops without a jump. */}
        <svg className={styles.stitchLine} width="260" height="14" viewBox="0 0 260 14" aria-hidden="true">
          <path className="stitch" d="M2 7 H258" strokeWidth="3" strokeLinecap="round" strokeDasharray="14 14" />
        </svg>

        <p className={styles.lead}>
          From key-hole surgery to your baby&apos;s first vaccine. Whether you need a consultation,
          a dressing or a vaccination, each visit is with an experienced specialist.
        </p>
      </div>

      <ul role="list" className={styles.jumps}>
        {JUMP_CARDS.map(({ category, title, Icon, tone }) => (
          <li key={category}>
            {/* search: '' clears any ?filter, so the target section is shown before Layout
                scrolls to it. */}
            <Link to={{ search: '', hash: `#${category}` }} className={`lift ${styles.jump} ${styles[category]}`}>
              <span className={styles.jumpIcon}>
                <Icon size={30} />
              </span>
              <span className={styles.jumpText}>
                <span className={`h ${styles.jumpTitle}`}>{title}</span>
                <span className={styles.jumpMeta}>
                  {servicesByCategory(category).length} services · {doctorForCategory(category).name}
                </span>
              </span>
              <span className={`tone-${tone} ${styles.jumpArrow}`} aria-hidden="true">
                <span className="arr">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
