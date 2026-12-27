import Reveal from '../../../../components/ui/Reveal';
import { DONATIONS, DONATIONS_ICON } from '../../../../data/socialWork';
import SectionHead from '../../SectionHead';
import SocialWorkCard from '../../SocialWorkCard';
import anchor from '../../sectionAnchor.module.css';
import styles from './DonationsSection.module.css';

/* Donations: heading row and two cards. id="donations" is the target of the hero
   jump link and Home's blood donation card. */
export default function DonationsSection() {
  return (
    <section
      id="donations"
      aria-labelledby="donations-title"
      className={`container ${styles.section} ${anchor.anchor}`}
    >
      <SectionHead
        titleId="donations-title"
        title={
          <>
            Donations <span className={styles.accent}>when it mattered</span>
          </>
        }
        text="Stepping in during blood shortages and the COVID-19 pandemic."
      />

      <ul role="list" className={styles.grid}>
        {DONATIONS.map((item, i) => (
          <Reveal as="li" key={item.slug} delay={i * 80} className={styles.cell}>
            <SocialWorkCard item={item} tone="peach" Icon={DONATIONS_ICON} variant="donation" />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
