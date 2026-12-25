import { Link } from 'react-router-dom';
import ButtonLink from '../../../../components/ui/ButtonLink';
import { CLINIC } from '../../../../data/clinic';
import { bookingPath, doctorForCategory, servicesListPath, type KnownService } from '../../../../data/services';
import { TONE_CLASS } from '../../tone';
import GlanceCard from './GlanceCard';
import styles from './ServiceHero.module.css';

const PILL_LABEL = { surgical: 'Surgical service', paediatric: 'Paediatric service' } as const;

interface ServiceHeroProps {
  service: KnownService;
}

/*
 * Breadcrumb, then two columns: pill, headline, stitch line, intro and buttons on the
 * left; the "At a glance" card on the right (below the text once they wrap).
 * No Reveal: it's the first thing on screen, so fading it in would only delay it.
 * Colours come from the category variables on the page root (serviceTone.module.css).
 */
export default function ServiceHero({ service }: ServiceHeroProps) {
  const { title, category, summary, detail } = service;
  const doctor = doctorForCategory(category);
  const paediatric = category === 'paediatric';

  return (
    <section aria-labelledby="service-title" className={`container ${styles.hero}`}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <ol role="list">
          <li>
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
          </li>
          <li>
            {/* Back to the list, filtered to this service's category */}
            <Link to={servicesListPath(category)}>Services</Link>
            <span aria-hidden="true">›</span>
          </li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>

      <div className={styles.row}>
        <div className={styles.copy}>
          <p className={`${TONE_CLASS[category]} ${styles.pill}`}>{PILL_LABEL[category]}</p>

          <h1 id="service-title" className={`h ${styles.title}`}>
            {detail?.heading ? (
              <>
                {detail.heading.lead}
                <br />
                <span className={styles.accent}>{detail.heading.accent}</span>
              </>
            ) : (
              title
            )}
          </h1>

          {/* Same stitch line as the other heroes (14 + 14 dashes = the 28px march). */}
          <svg className={styles.stitchLine} width="260" height="14" viewBox="0 0 260 14" aria-hidden="true">
            <path className="stitch" d="M2 7 H258" strokeWidth="3" strokeLinecap="round" strokeDasharray="14 14" />
          </svg>

          <p className={styles.lead}>{detail?.intro ?? summary}</p>

          <div className={`button-row ${styles.actions}`}>
            <ButtonLink to={bookingPath(service)} variant={paediatric ? 'coral' : 'primary'} size="lg" className="pulse">
              {detail?.bookLabel ?? 'Book a consultation'}
            </ButtonLink>
            <ButtonLink href={CLINIC.phone.href} variant={paediatric ? 'secondaryCoral' : 'secondary'} size="lg">
              Call {CLINIC.phone.display}
            </ButtonLink>
          </div>
        </div>

        <GlanceCard
          category={category}
          facts={[
            { label: 'Specialist', value: doctor.name },
            { label: 'Experience', value: `Since ${doctor.since}` },
            // Up to two service-specific facts; a service without detail gets two general ones.
            ...(detail?.glance.slice(0, 2) ?? [
              { label: 'First step', value: 'In-person consult' },
              { label: 'Category', value: doctor.department },
            ]),
          ]}
        />
      </div>
    </section>
  );
}
