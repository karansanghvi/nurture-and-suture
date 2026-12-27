import { Link } from 'react-router-dom';
import PillBadge from '../../../../components/ui/PillBadge';
import { JUMP_LINKS, STAT_TILES } from './heroData';
import styles from './SocialWorkHero.module.css';

/*
 * Social Work hero: badge, headline, stitch line, intro and jump links on the left;
 * four stat tiles on the right.
 * No Reveal: it's the first thing on screen, so fading it in would only delay it.
 */
export default function SocialWorkHero() {
  return (
    <section aria-labelledby="social-work-title" className={`container ${styles.hero}`}>
      <div className={styles.copy}>
        <PillBadge tag="Social work" tone="peach" className={styles.badge}>
          Vaccine drives, donations &amp; media
        </PillBadge>

        <h1 id="social-work-title" className={`h ${styles.title}`}>
          Giving back to
          <br />
          <span className={styles.aqua}>our community</span>
          <span className={styles.coral}>.</span>
        </h1>

        {/* Same as the other heroes: 14 + 14 dashes so the global .stitch march (28px)
            loops without a jump. */}
        <svg className={styles.stitchLine} width="260" height="14" viewBox="0 0 260 14" aria-hidden="true">
          <path className="stitch" d="M2 7 H258" strokeWidth="3" strokeLinecap="round" strokeDasharray="14 14" />
        </svg>

        <p className={styles.lead}>
          Vaccination drives, donations during shortages and a pandemic, and trusted health
          advice on national television.
        </p>

        {/* <Link to="#…">, not href: Layout then scrolls smoothly to the section. */}
        <nav aria-label="On this page">
          <ul role="list" className={styles.jumps}>
            {JUMP_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className={styles.jump}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul role="list" className={styles.tiles}>
        {STAT_TILES.map(({ value, spokenValue, label, tone }) => (
          <li key={label} className={`${styles.tile} ${styles[tone]}`}>
            {/* One <p>, so it reads as a phrase: "4 MR vaccine drives". */}
            <p className={styles.tileText}>
              {spokenValue ? (
                <>
                  <strong className={`h ${styles.value}`} aria-hidden="true">{value}</strong>
                  <span className="sr-only">{spokenValue}</span>
                </>
              ) : (
                <strong className={`h ${styles.value}`}>{value}</strong>
              )}{' '}
              <span className={styles.label}>{label}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
