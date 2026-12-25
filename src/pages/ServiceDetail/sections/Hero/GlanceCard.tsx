import type { ServiceCategory } from '../../../../data/services';
import styles from './GlanceCard.module.css';

/** Heartbeat line under the facts: a plain beat for surgery, a beat into a heart for paediatrics. */
const ECG_PATH: Record<ServiceCategory, string> = {
  surgical: 'M0 50 H170 L190 18 L210 74 L232 6 L254 62 L272 50 H500',
  paediatric:
    'M0 50 H150 L168 30 L182 50 H200 L222 8 L244 72 L262 50 H290 C302 22 336 22 336 44 C336 22 370 22 382 50 C370 66 336 78 336 78 C336 78 302 66 290 50 M382 50 H500',
};

interface GlanceCardProps {
  category: ServiceCategory;
  facts: readonly { label: string; value: string }[];
}

/** "At a glance" card in the service hero. Colours: --glance-* on the page root. */
export default function GlanceCard({ category, facts }: GlanceCardProps) {
  return (
    <div className={styles.card}>
      <p className={styles.eyebrow}>At a glance</p>

      <dl className={styles.facts}>
        {facts.map(({ label, value }) => (
          <div key={label} className={styles.fact}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      {/* Faint full line, with a copy on top that draws itself (global .draw; shown
          whole under reduced motion). */}
      <svg className={styles.ecg} viewBox="0 0 500 84" aria-hidden="true" focusable="false">
        <path className={styles.ecgFaint} d={ECG_PATH[category]} />
        <path className="draw" d={ECG_PATH[category]} />
      </svg>
    </div>
  );
}
