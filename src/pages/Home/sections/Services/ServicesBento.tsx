import { Link } from 'react-router-dom';
import Reveal from '../../../../components/ui/Reveal';
import { SurgicalIllustration, PaediatricIllustration } from './BentoIllustrations';
import { SERVICE_TILES } from './bentoData';
import { doctorForCategory, servicesListPath } from '../../../../data/services';
import styles from './ServicesBento.module.css';

/*
 * Home page "services" bento: two large feature cards, four small tiles and a
 * "See all" bar.
 *
 * Each <Reveal> IS the grid cell (it gets the cell classes). The <Link> inside
 * fills it. Reveal animates transform on the cell and the global "lift" class
 * animates transform on the Link, so the two never fight over one element.
 */
export default function ServicesBento() {
  return (
    <section aria-labelledby="services-title" className={`container ${styles.section}`}>
      <Reveal className={styles.head}>
        <h2 id="services-title" className={`h section-title ${styles.title}`}>
          Care for every<br />stage of life<span className={styles.dot}>.</span>
        </h2>
        <p className={styles.intro}>
          A consultation, a dressing or a vaccination: each visit is handled by an experienced
          specialist.
        </p>
      </Reveal>

      <div className={styles.grid}>
        {/* Big card: surgical */}
        <Reveal className={`${styles.cell} ${styles.big}`}>
          <Link to={servicesListPath('surgical')} className={`lift ${styles.card} ${styles.feature} ${styles.surgical}`}>
            <span className={styles.eyebrow}>{`Surgical · ${doctorForCategory('surgical').name}`}</span>
            <SurgicalIllustration className={styles.art} />
            <div className={styles.body}>
              <h3 className={`h ${styles.featureTitle}`}>
                General, GI &amp;<br />laparoscopic surgery
              </h3>
              <p className={styles.featureText}>
                Key-hole surgery means smaller scars, less pain, a shorter hospital stay and a
                faster recovery.
              </p>
              <span className={styles.cta}>
                Explore surgical care <span className="arr" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Big card: paediatric */}
        <Reveal delay={100} className={`${styles.cell} ${styles.big}`}>
          <Link to={servicesListPath('paediatric')} className={`lift tone-peach ${styles.card} ${styles.feature} ${styles.paed}`}>
            <span className={styles.eyebrow}>{`Paediatric · ${doctorForCategory('paediatric').name}`}</span>
            <PaediatricIllustration className={styles.art} />
            <div className={styles.body}>
              <h3 className={`h ${styles.featureTitle}`}>
                Newborn, child &amp;<br />adolescent care
              </h3>
              <p className={styles.featureText}>
                Vaccines given by the paediatrician herself, plus growth checks, nutrition and
                allergy care.
              </p>
              <span className={styles.cta}>
                Explore child care <span className="arr" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Small tiles, staggered after the big cards */}
        {SERVICE_TILES.map(({ title, subtitle, to, Icon, tone }, i) => (
          <Reveal key={to} delay={150 + i * 60} className={styles.cell}>
            <Link to={to} className={`lift tone-${tone} ${styles.card} ${styles.tile} ${styles[tone]}`}>
              <Icon size={32} strokeWidth={1.8} />
              <div className={styles.tileText}>
                <h3 className={`h ${styles.tileTitle}`}>{title}</h3>
                <span className={styles.tileSub}>{subtitle}</span>
              </div>
              <span className={styles.tileArrow} aria-hidden="true">
                <span className="arr" aria-hidden="true">→</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      {/* "See all" bar */}
      <Reveal className={styles.seeAllWrap}>
        <Link to="/services" className={`lift ${styles.seeAll}`}>
          <span className={`h ${styles.seeAllTitle}`}>See all services</span>
          <span className={styles.seeAllArrow} aria-hidden="true">
            <span className="arr" aria-hidden="true">→</span>
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
