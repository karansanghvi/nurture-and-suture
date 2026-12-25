import Reveal from '../../../../components/ui/Reveal';
import { CheckIcon } from '../../../../components/ui/icons';
import type { ServiceCategory } from '../../../../data/services';
import type { ServiceDetail } from '../../../../data/serviceDetails';
import { TONE_CLASS } from '../../tone';
import styles from './ServiceBody.module.css';

/** Delay between benefit cards in a row (at most 3 steps: a row has up to 4 cards). */
const STAGGER_MS = 80;

interface ServiceBodyProps {
  detail: ServiceDetail;
  category: ServiceCategory;
}

/** "01", "02", … */
const twoDigits = (n: number) => String(n).padStart(2, '0');

/*
 * Long-form content of a service page: text sections, benefit cards and a numbered list.
 * Only rendered when the service has detail content; each block only if it has data.
 * Headings Reveal on their own (not the whole block), so the cards can stagger in
 * without a Reveal inside a Reveal.
 */
export default function ServiceBody({ detail, category }: ServiceBodyProps) {
  const { sections, benefits, listTitle, list } = detail;
  const tone = TONE_CLASS[category];

  return (
    <div className={`container ${styles.body}`}>
      {sections.map((section, i) => (
        <Reveal as="section" key={section.title} aria-labelledby={`detail-${i}`} className={styles.text}>
          <h2 id={`detail-${i}`} className={`h ${styles.title}`}>
            {section.title}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </Reveal>
      ))}

      {benefits && benefits.length > 0 && (
        <section aria-labelledby="benefits-title">
          <Reveal as="h2" id="benefits-title" className={`h ${styles.title} ${styles.blockTitle}`}>
            Benefits
          </Reveal>
          <ul role="list" className="grid-quad">
            {benefits.map((benefit, i) => (
              <Reveal as="li" key={benefit.title} delay={(i % 4) * STAGGER_MS} className={styles.cell}>
                <div className={`lift ${styles.benefit}`}>
                  <span className={`${tone} ${styles.check}`}>
                    <CheckIcon size={22} strokeWidth={2.4} />
                  </span>
                  <h3 className={`h ${styles.benefitTitle}`}>{benefit.title}</h3>
                  <p className={styles.benefitText}>{benefit.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {list && list.length > 0 && (
        <Reveal as="section" aria-labelledby="list-title">
          <h2 id="list-title" className={`h ${styles.title} ${styles.blockTitle}`}>
            {listTitle ?? 'What we offer'}
          </h2>
          {/* The visible numbers are decorative; screen readers already announce a list. */}
          <ol role="list" className={styles.list}>
            {list.map((item, i) => (
              <li key={item} className={styles.item}>
                <span className={`${tone} ${styles.number}`} aria-hidden="true">
                  {twoDigits(i + 1)}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </Reveal>
      )}
    </div>
  );
}
