import { FILTERS, type ProgramFilterValue } from './catalogueData';
import styles from './ProgramFilter.module.css';

interface ProgramFilterProps {
  value: ProgramFilterValue;
  onChange: (value: ProgramFilterValue) => void;
}

/*
 * Chips that show all programs or one category (they wrap onto more lines when needed).
 * Toggle buttons in a group, as on the Services page, not ARIA tabs: they filter the
 * grid below rather than switching between tab panels. aria-pressed marks the active one.
 */
export default function ProgramFilter({ value, onChange }: ProgramFilterProps) {
  return (
    <div role="group" aria-label="Filter programs" className={styles.group}>
      {FILTERS.map((filter) => (
        <button
          key={filter.value}
          type="button"
          aria-pressed={filter.value === value}
          className={styles.chip}
          onClick={() => onChange(filter.value)}
        >
          {/* Screen readers hear "Adolescent health, 8 programs"; the hidden words
              keep the name matching the visible text ("Adolescent health 8"). */}
          {filter.label}
          <span className={styles.count}>
            <span className="sr-only">, </span>
            {filter.count}
            <span className="sr-only"> programs</span>
          </span>
        </button>
      ))}
    </div>
  );
}
