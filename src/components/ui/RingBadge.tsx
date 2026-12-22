import { useId } from 'react';
import { HeartIcon } from './icons';
import styles from './RingBadge.module.css';

interface RingBadgeProps {
  /** Text that runs round the ring (repeat a separator at the end so it loops cleanly) */
  text: string;
  /** What screen readers hear instead of the curved text */
  label: string;
}

/* Circumference of the r=46 text path (2 × π × 46 ≈ 289). textLength stretches or
   squeezes the letter spacing so the text fills the ring exactly, so the end never
   overlaps the start or leaves a gap, whatever the font renders. */
const RING_LENGTH = 289;

/**
 * Round badge: text spinning slowly round a coral circle with a beating heart.
 * The SVG is role="img" with an aria-label, so screen readers read the label once
 * and skip the curved text.
 */
export default function RingBadge({ text, label }: RingBadgeProps) {
  // useId returns something like ":r1:", which isn't safe in an href="#…", so strip it.
  const pathId = `ring-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className={styles.badge}>
      <svg className={`spin-s ${styles.ring}`} viewBox="0 0 120 120" role="img" aria-label={label}>
        <defs>
          <path id={pathId} d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className={styles.text} textLength={RING_LENGTH} lengthAdjust="spacing">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>

      <span className={styles.centre} aria-hidden="true">
        <HeartIcon size={24} className="beat" />
      </span>
    </div>
  );
}
