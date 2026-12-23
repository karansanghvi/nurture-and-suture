import type { ReactNode } from 'react';
import styles from './PillBadge.module.css';

interface PillBadgeProps {
  /** Short coloured label at the start, e.g. "ISO 9001:2015" or "About us" */
  tag: ReactNode;
  tone: 'peach' | 'mint';
  /** The rest of the badge text */
  children: ReactNode;
  /** Placement from the parent, e.g. align-self in a flex column */
  className?: string;
}

/** White pill with a coloured tag, shown above a page's h1 (Home and About heroes). */
export default function PillBadge({ tag, tone, children, className = '' }: PillBadgeProps) {
  return (
    <p className={`${styles.badge} ${className}`}>
      <span className={`tone-${tone} ${styles.tag} ${styles[tone]}`}>{tag}</span>
      {children}
    </p>
  );
}
