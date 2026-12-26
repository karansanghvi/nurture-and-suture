import PillBadge from '../../../../components/ui/PillBadge';
import { PROGRAM_STATS, programsCountLabel } from '../../../../data/programs';
import styles from './ProgramsHero.module.css';

/*
 * Programs page hero: one centred column (like the About hero) with the badge,
 * headline, stitch line, intro and three stats.
 * No Reveal: it's the first thing on screen, so fading it in would only delay it.
 */
export default function ProgramsHero() {
  return (
    <section aria-labelledby="programs-title" className={`container ${styles.hero}`}>
      <div className={styles.inner}>
        <PillBadge tag="Programs" tone="peach" className={styles.badge}>
          Free talks, camps &amp; workshops
        </PillBadge>

        <h1 id="programs-title" className={`h ${styles.title}`}>
          Health care that goes
          <br />
          <span className={styles.aqua}>beyond the clinic</span>
          <span className={styles.coral}>.</span>
        </h1>

        {/* Same as the About hero's: 14 + 14 dashes so the global .stitch march (28px)
            loops without a jump. */}
        <svg className={styles.stitchLine} width="260" height="14" viewBox="0 0 260 14" aria-hidden="true">
          <path className="stitch" d="M2 7 H258" strokeWidth="3" strokeLinecap="round" strokeDasharray="14 14" />
        </svg>

        <p className={styles.lead}>
          CPR drives, school health camps and talks for teenagers, parents, nurses and doctors
          across Mumbai, always free of charge.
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
    </section>
  );
}
