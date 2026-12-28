import type { ReactNode } from 'react';
import Reveal from './Reveal';
import ButtonLink from './ButtonLink';
import { CLINIC } from '../../data/clinic';
import { bookingFormPath } from '../../data/nav';
import styles from './StitchedCta.module.css';

interface StitchedCtaProps {
  /** id for the h2 (the section is labelled by it); must be unique on the page */
  titleId: string;
  heading: ReactNode;
  /** Small line under the heading, e.g. the clinic hours */
  subline?: ReactNode;
  /** md: the Home banner. lg: bigger panel, heading and buttons (About). */
  size?: 'md' | 'lg';
  /** Where the Book button goes; default the Contact page's form, bookingFormPath() (e.g. a service page's booking link) */
  bookTo?: string;
  /** Text of that button; default "Book appointment" (e.g. "Contact us" on Programs) */
  bookLabel?: string;
}

/*
 * Closing banner for a page: mint panel with a marching "stitched" border,
 * a heading, an optional subline and the Book / Call buttons.
 * The Reveal IS the panel (no extra wrapper).
 */
export default function StitchedCta({ titleId, heading, subline, size = 'md', bookTo = bookingFormPath(), bookLabel = 'Book appointment' }: StitchedCtaProps) {
  return (
    <section aria-labelledby={titleId} className={`container ${styles.section} ${styles[size]}`}>
      <Reveal className={`tone-mint ${styles.panel}`}>
        {/* Dashed border inset from the panel edge. The dash pattern, colour and corner
            radius are set in the CSS; the global .stitch class only makes the dashes march. */}
        <svg className={styles.border} aria-hidden="true" focusable="false">
          <rect className="stitch" x="0" y="0" width="100%" height="100%" fill="none" />
        </svg>

        <div className={styles.text}>
          <h2 id={titleId} className={`h ${styles.title}`}>
            {heading}
          </h2>
          {subline && <p className={styles.subline}>{subline}</p>}
        </div>

        <div className={`button-row ${styles.actions}`}>
          <ButtonLink to={bookTo} variant="primary" size={size}>
            {bookLabel}
          </ButtonLink>
          <ButtonLink href={CLINIC.phone.href} variant="secondary" size={size}>
            Call {CLINIC.phone.display}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
