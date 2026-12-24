import { Link } from 'react-router-dom';
import Reveal from '../../../../components/ui/Reveal';
import {
  doctorForCategory,
  servicePath,
  servicesByCategory,
  type ServiceCategory as Category,
} from '../../../../data/services';
import { CATEGORY_COPY } from './catalogueData';
import styles from './ServiceCategory.module.css';

/** Delay between cards in the same row. Each row reveals as it scrolls in, so the
    delay restarts per row (column 0, 1, 2) instead of growing with the card's index. */
const STAGGER_MS = 90;
const COLUMNS = 3;

/** Card tile colour per category (global .tone-*); the icon colour is in the CSS. */
const TONE: Record<Category, string> = { surgical: 'tone-mint', paediatric: 'tone-peach' };

interface ServiceCategoryProps {
  category: Category;
}

/** One category's heading and its grid of service cards. id = category, so #surgical links here. */
export default function ServiceCategory({ category }: ServiceCategoryProps) {
  const doctor = doctorForCategory(category);
  const copy = CATEGORY_COPY[category];
  const titleId = `${category}-title`;

  return (
    <section id={category} aria-labelledby={titleId} className={`container ${styles.section} ${styles[category]}`}>
      <Reveal className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {doctor.department} · {doctor.name}
          </p>
          <h2 id={titleId} className="h section-title">
            {copy.titleStart} <span className={styles.accent}>services</span>
          </h2>
        </div>
        <p className={styles.intro}>{copy.intro}</p>
      </Reveal>

      <ul role="list" className={styles.grid}>
        {servicesByCategory(category).map(({ slug, title, summary, Icon }, i) => (
          <Reveal as="li" key={slug} delay={(i % COLUMNS) * STAGGER_MS} className={styles.item}>
            <article className={`lift ${styles.card}`}>
              <span className={`${TONE[category]} ${styles.icon}`}>
                <Icon size={26} />
              </span>
              <h3 className={`h ${styles.cardTitle}`}>{title}</h3>
              <p className={styles.summary}>{summary}</p>
              <Link to={servicePath(slug)} className={styles.more}>
                Read more<span className="sr-only"> about {title}</span>{' '}
                <span className="arr" aria-hidden="true">→</span>
              </Link>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
