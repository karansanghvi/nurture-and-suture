import { Link } from 'react-router-dom';
import Reveal from '../../../../components/ui/Reveal';
import { COMMUNITY_EVENTS } from './communityData';
import { CLINIC_FACTS } from '../../../../data/clinic';
import { programsCountLabel } from '../../../../data/programs';
import styles from './CommunitySection.module.css';

/*
 * Home page community section: heading + two stats, then four photo cards
 * (health camps, talks and donations) linking to Programs / Social Work.
 *
 * Each <li> is a <Reveal> and IS the grid cell; the card Link inside fills it.
 * Reveal moves the <li>; on hover/focus only the photo panel lifts (see the CSS).
 */
/* Caption split: everything up to the last word (with its trailing space), and the last word. */
const leadWords = (text: string) => text.slice(0, text.lastIndexOf(' ') + 1);
const lastWord = (text: string) => text.slice(text.lastIndexOf(' ') + 1);

export default function CommunitySection() {
  return (
    <section aria-labelledby="community-title" className={`container ${styles.section}`}>
      <Reveal className={styles.head}>
        <h2 id="community-title" className={`h section-title ${styles.title}`}>
          Care that goes<br />beyond the clinic
        </h2>

        {/* Each stat is one <p>, so it reads as a phrase: "29+ talks & health camps". */}
        <div className={styles.stats}>
          <p className={styles.stat}>
            <strong className={`h ${styles.statNumber}`}>{programsCountLabel}</strong>{' '}
            <span className={styles.statLabel}>talks &amp; health camps</span>
          </p>
          <p className={styles.stat}>
            <strong className={`h ${styles.statNumber}`}>{CLINIC_FACTS.tvChannels}</strong>{' '}
            <span className={styles.statLabel}>national TV channels</span>
          </p>
        </div>
      </Reveal>

      {/* role="list": Safari drops list semantics when list-style is none. */}
      <ul className={`grid-quad ${styles.grid}`} role="list">
        {COMMUNITY_EVENTS.map(({ title, to, tone, photo }, i) => (
          <Reveal as="li" key={title} delay={i * 80} className={styles.cell}>
            <Link to={to} className={styles.card}>
              <div className={`tone-${tone} ${styles.panel}`}>
                {/* alt="": the caption below already names the event. */}
                {photo && (
                  <img className={styles.photo} src={photo} alt="" loading="lazy" decoding="async" />
                )}
              </div>
              <span className={styles.caption}>
                {leadWords(title)}
                {/* The last word and the arrow can't be split, so the arrow never
                    wraps onto a line of its own. */}
                <span className={styles.nowrap}>
                  {lastWord(title)}&nbsp;
                  {/* Decorative: hidden so the link's name is just the caption. */}
                  <span className="arr" aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
