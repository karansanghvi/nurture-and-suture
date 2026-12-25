import { Link } from 'react-router-dom';
import Reveal from '../../../../components/ui/Reveal';
import { getRelated, servicePath, type ServiceSlug } from '../../../../data/services';
import styles from './RelatedServices.module.css';

const STAGGER_MS = 90;

interface RelatedServicesProps {
  slug: ServiceSlug;
}

/** Cards linking to other services (getRelated: never the current one). */
export default function RelatedServices({ slug }: RelatedServicesProps) {
  const related = getRelated(slug);
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-title" className={`container ${styles.section}`}>
      <Reveal as="h2" id="related-title" className={`h ${styles.title}`}>
        Related services
      </Reveal>

      <ul role="list" className={styles.grid}>
        {related.map((service, i) => (
          <Reveal as="li" key={service.slug} delay={i * STAGGER_MS} className={styles.cell}>
            <Link to={servicePath(service.slug)} className={`lift ${styles.card}`}>
              <span className={`h ${styles.cardTitle}`}>{service.title}</span>
              <span className={styles.summary}>{service.summary}</span>
              <span className={styles.more}>
                View service <span className="arr" aria-hidden="true">→</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
