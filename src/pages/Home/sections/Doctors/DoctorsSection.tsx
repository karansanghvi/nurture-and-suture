import Reveal from '../../../../components/ui/Reveal';
import RingBadge from '../../../../components/ui/RingBadge';
import DoctorCard from '../../../../components/doctors/DoctorCard';
import { CLINIC_FACTS, DOCTORS } from '../../../../data/clinic';
import styles from './DoctorsSection.module.css';

/*
 * Home page "The doctors behind the care" section.
 * Reveal moves its wrapper div; the card's tilt rotates the <article> inside it,
 * so the two transforms never share an element.
 */
export default function DoctorsSection() {
  return (
    <section aria-labelledby="doctors-title" className={`container ${styles.section}`}>
      <Reveal className={styles.head}>
        <RingBadge
          text={`${CLINIC_FACTS.yearsOfCare} YEARS OF CARE ✚ SINCE ${CLINIC_FACTS.since} ✚ `}
          label={`${CLINIC_FACTS.yearsOfCare.replace('+', ' plus')} years of care, since ${CLINIC_FACTS.since}`}
        />
        <h2 id="doctors-title" className={`h section-title ${styles.title}`}>
          The doctors behind<br />the <span className={styles.accent}>care</span>
        </h2>
      </Reveal>

      <div className={styles.grid}>
        {DOCTORS.map((doctor, i) => (
          <Reveal key={doctor.slug} delay={i * 120}>
            <DoctorCard doctor={doctor} tilt={i === 0 ? 'left' : 'right'} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
