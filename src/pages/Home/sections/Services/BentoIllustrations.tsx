import { useSyncExternalStore } from 'react';

/*
 * Animated illustrations for the two large bento cards on the Home page.
 * Converted from the Nurture & Suture design file.
 *
 * The moving dots use SVG's own animation elements
 * (<animate>, <animateMotion>), which CSS's prefers-reduced-motion rule
 * can't stop, so this file checks the setting itself and renders a still
 * version when it's on. The .draw / .beat classes are global CSS
 * animations from animations.css and are already handled by the global rule.
 */

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

/* ------------------------------------------------------------------ */
/* Surgical card: ECG line with a travelling dot.                     */
/* ------------------------------------------------------------------ */

const ECG_SURGICAL = 'M0 90 H150 L175 30 L200 140 L225 10 L250 110 L270 90 H500';

export function SurgicalIllustration({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <svg className={className} viewBox="0 -10 500 170" aria-hidden="true" focusable="false">
      {/* Faint full trace + the line that draws itself */}
      <path d={ECG_SURGICAL} fill="none" stroke="#7FE3E7" strokeWidth="4" strokeLinejoin="round" opacity=".25" />
      <path className="draw" d={ECG_SURGICAL} fill="none" stroke="#7FE3E7" strokeWidth="4" strokeLinejoin="round" />

      {/* Dot travelling along the trace, with a pulsing halo */}
      <g transform={reduced ? 'translate(225 10)' : undefined}>
        <circle r="16" fill="#7FE3E7" opacity=".25">
          {!reduced && <animate attributeName="r" values="10;18;10" dur="1s" repeatCount="indefinite" />}
        </circle>
        <circle r="7" fill="#fff" />
        {!reduced && <animateMotion dur="3s" repeatCount="indefinite" path={ECG_SURGICAL} />}
      </g>

    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Paediatric card: ECG line that becomes a beating heart, with a dot  */
/* travelling along it.                                                */
/* ------------------------------------------------------------------ */

const HEART_SHAPE =
  'M285 100 C300 60 340 60 340 90 C340 60 380 60 395 100 C380 130 340 150 340 150 C340 150 300 130 285 100 Z';

const ECG_PAED_FULL =
  'M0 100 H130 L150 70 L165 100 H190 L212 30 L236 150 L256 100 H285 C300 60 340 60 340 90 C340 60 380 60 395 100 C380 130 340 150 340 150 C340 150 300 130 285 100 M395 100 H500';

/* The dot's route skips the bottom half of the heart */
const ECG_PAED_MOTION =
  'M0 100 H130 L150 70 L165 100 H190 L212 30 L236 150 L256 100 H285 C300 60 340 60 340 90 C340 60 380 60 395 100 H500';

export function PaediatricIllustration({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <svg className={className} viewBox="0 10 500 155" aria-hidden="true" focusable="false">
      {/* Soft heart fill that beats (global .beat class) */}
      <path className="beat" d={HEART_SHAPE} fill="#FF6B6B" opacity=".3" />

      {/* Faint full trace + the line that draws itself */}
      <path
        d={ECG_PAED_FULL}
        fill="none"
        stroke="#E8574F"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity=".2"
      />
      <path
        className="draw"
        d={ECG_PAED_FULL}
        fill="none"
        stroke="#E8574F"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Travelling dot with a pulsing halo */}
      <g transform={reduced ? 'translate(212 30)' : undefined}>
        <circle r="16" fill="#FF6B6B" opacity=".3">
          {!reduced && <animate attributeName="r" values="10;18;10" dur="1s" repeatCount="indefinite" />}
        </circle>
        <circle r="7" fill="#fff" stroke="#E8574F" strokeWidth="3" />
        {!reduced && <animateMotion dur="3.4s" repeatCount="indefinite" path={ECG_PAED_MOTION} />}
      </g>

    </svg>
  );
}
