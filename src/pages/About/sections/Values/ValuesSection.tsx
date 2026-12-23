import Reveal from '../../../../components/ui/Reveal';
import { VALUES } from './valuesData';
import styles from './ValuesSection.module.css';

/*
 * About page values: heading, then four cards in the global .grid-quad.
 * Each <li> is a Reveal (moves in); the card inside lifts on hover (.lift),
 * so the two transforms never share an element.
 */
export default function ValuesSection() {
  return (
    <section aria-labelledby="values-title" className={`container ${styles.section}`}>
      <Reveal as="h2" id="values-title" className={`h section-title ${styles.title}`}>
        What we <span className={styles.accent}>believe in</span>
      </Reveal>

      {/* role="list": Safari drops list semantics when list-style is none. */}
      <ul role="list" className={`grid-quad ${styles.grid}`}>
        {VALUES.map(({ Icon, tone, title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 80} className={styles.item}>
            <div className={`lift ${styles.card}`}>
              <span className={`tone-${tone} ${styles.icon} ${styles[tone]}`}>
                <Icon size={26} />
              </span>
              <h3 className={`h ${styles.cardTitle}`}>{title}</h3>
              <p className={styles.text}>{text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
