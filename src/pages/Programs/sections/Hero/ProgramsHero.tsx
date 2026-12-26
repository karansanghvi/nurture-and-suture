import PillBadge from '../../../../components/ui/PillBadge';
import { PARTNERS, PROGRAM_STATS, programsCountLabel } from '../../../../data/programs';
import tone from '../../programTone.module.css';
import styles from './ProgramsHero.module.css';

/*
 * Programs page hero: badge, headline, intro and three stats on the left; the
 * "In partnership with" card on the right.
 * No Reveal: it's the first thing on screen, so fading it in would only delay it.
 */
export default function ProgramsHero() {
  return (
    <section aria-labelledby="programs-title" className={`container ${styles.hero}`}>
      <div className={styles.copy}>
        <PillBadge tag="Programs" tone="peach" className={styles.badge}>
          Talks, camps &amp; workshops
        </PillBadge>

        <h1 id="programs-title" className={`h ${styles.title}`}>
          Health care that goes
          <br />
          <span className={styles.aqua}>beyond the clinic</span>
          <span className={styles.coral}>.</span>
        </h1>

        <p className={styles.lead}>
          CPR drives, school health camps and talks for teenagers, parents, nurses and doctors
          across Mumbai.
        </p>

        {/* Each stat is one <p>, so it reads as a phrase: "29+ programs". */}
        <div className={styles.stats}>
          <p className={styles.stat}>
            <strong className={`h ${styles.statNumber} ${styles.teal}`}>{programsCountLabel}</strong>{' '}
            <span className={styles.statLabel}>programs</span>
          </p>
          <p className={styles.stat}>
            <strong className={`h ${styles.statNumber} ${styles.coral}`}>{PROGRAM_STATS.schools}</strong>{' '}
            <span className={styles.statLabel}>schools &amp; colleges</span>
          </p>
          <p className={styles.stat}>
            <strong className={`h ${styles.statNumber} ${styles.teal}`}>{PROGRAM_STATS.students}</strong>{' '}
            <span className={styles.statLabel}>students reached</span>
          </p>
        </div>
      </div>

      {/* A real section of the page (it has its own h2), so screen readers can jump to it. */}
      <section aria-labelledby="partners-title" className={styles.partners}>
        <h2 id="partners-title" className={`h ${styles.partnersTitle}`}>
          In partnership with
        </h2>
        {/* role="list": Safari drops list semantics when list-style is none. */}
        <ul role="list" className={styles.partnerList}>
          {PARTNERS.map(({ name, detail, tone: partnerTone }) => (
            <li key={name} className={`tone-${partnerTone} ${tone[partnerTone]} ${styles.partner}`}>
              <span className={`h ${styles.partnerName}`}>{name}</span>{' '}
              <span className={styles.partnerDetail}>{detail}</span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
