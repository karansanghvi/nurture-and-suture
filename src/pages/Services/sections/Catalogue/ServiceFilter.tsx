import { useHeightVar } from '../../../../hooks/useHeightVar';
import { FILTERS, type ServiceFilterValue } from './catalogueData';
import styles from './ServiceFilter.module.css';

interface ServiceFilterProps {
  value: ServiceFilterValue;
  onChange: (value: ServiceFilterValue) => void;
}

/*
 * Sticky row of toggle buttons that shows all services or one category.
 * Toggle buttons in a group, not ARIA tabs: it filters the sections below rather
 * than switching between tab panels. aria-pressed marks the active one.
 */
export default function ServiceFilter({ value, onChange }: ServiceFilterProps) {
  // Its height, as --filter-h on the parent, so the sections' scroll-margin can clear it.
  const barRef = useHeightVar<HTMLDivElement>('--filter-h', 'parent');

  return (
    <div ref={barRef} className={styles.bar}>
      <div role="group" aria-label="Filter services" className={styles.group}>
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            aria-pressed={filter.value === value}
            className={styles.button}
            onClick={() => onChange(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}
