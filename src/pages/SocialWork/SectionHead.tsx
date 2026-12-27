import type { ReactNode } from 'react';
import Reveal from '../../components/ui/Reveal';
import styles from './SectionHead.module.css';

interface SectionHeadProps {
  /** id of the h2 (the section is labelled by it) */
  titleId: string;
  /** h2 content; wrap the accent words in a span with the section's colour class */
  title: ReactNode;
  /** Short line on the right */
  text: string;
}

/** Heading row shared by the MR campaign and Donations sections: h2 left, a line of text right. */
export default function SectionHead({ titleId, title, text }: SectionHeadProps) {
  return (
    <Reveal className={styles.head}>
      <h2 id={titleId} className="h section-title">
        {title}
      </h2>
      <p className={styles.text}>{text}</p>
    </Reveal>
  );
}
