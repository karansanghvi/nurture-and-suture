import Reveal from '../../../../components/ui/Reveal';
import { REASONS } from './whyUsData';
import styles from './WhyUsSection.module.css';

/*
 * Home page "why us" section: four numbered reasons.
 *
 * The reasons are an ordered list. Each <li> is a <Reveal> and IS the grid cell;
 * the card inside fills it. Reveal moves the <li>, and the global "lift" class
 * moves the card, so the two transforms never share an element.
 */
export default function WhyUsSection() {
  return (
    <section aria-labelledby="whyus-title" className={styles.section}>
      <div className="container">
        <Reveal>
          <h2 id="whyus-title" className={`h section-title ${styles.title}`}>
            Why patients from across the city <span className={styles.accent}>choose us</span>
          </h2>
        </Reveal>

        {/* role="list": Safari drops list semantics when list-style is none,
            so VoiceOver wouldn't announce "list, 4 items" without it. */}
        <ol className={`grid-quad ${styles.grid}`} role="list">
          {REASONS.map(({ title, text, tone }, i) => (
            <Reveal as="li" key={title} delay={i * 80} className={styles.cell}>
              {/* Not a link: "lift" is only a hover effect, so no tabindex or pointer. */}
              <div className={`lift ${styles.card} ${styles[tone]}`}>
                {/* Decorative: the <ol> already gives screen readers the numbering. */}
                <span className={`h ${styles.number}`} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className={`h ${styles.cardTitle}`}>{title}</h3>
                <p className={styles.text}>{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
