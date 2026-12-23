import Reveal from '../../../../components/ui/Reveal';
import { STATS } from './statsData';
import styles from './StatsPanel.module.css';

/*
 * White panel with four headline numbers. Each stat is one <p>, so it reads as a
 * phrase ("2 Senior specialists"). The Reveal IS the panel.
 */
export default function StatsPanel() {
  return (
    <div className="container">
      <Reveal className={styles.panel}>
        {STATS.map(({ value, label, tone, labelFirst }) => {
          const number = <span className={`h ${styles.number} ${styles[tone]}`}>{value}</span>;
          const text = <span className={styles.label}>{label}</span>;
          return (
            <p key={label} className={`${styles.stat} ${labelFirst ? styles.labelFirst : ''}`}>
              {labelFirst ? <>{text} {number}</> : <>{number} {text}</>}
            </p>
          );
        })}
      </Reveal>
    </div>
  );
}
