import Reveal from '../../../../components/ui/Reveal';
import DoctorProfile from '../../../../components/doctors/DoctorProfile';
import { DOCTORS } from '../../../../data/clinic';
import styles from './DoctorsProfiles.module.css';

/*
 * About page doctors: centred header, then one DoctorProfile per doctor,
 * alternating photo sides. id="doctors" is the hero's "Meet the doctors" target.
 * Reveal moves the wrapper; the profile inside has its own (bob) transforms.
 */
export default function DoctorsProfiles() {
  return (
    <section id="doctors" aria-labelledby="about-doctors-title" className={`container ${styles.section}`}>
      <Reveal className={styles.head}>
        <p className={styles.eyebrow}>Meet our doctors</p>
        <h2 id="about-doctors-title" className={`h section-title ${styles.title}`}>
          The people behind <span className={styles.accent}>your care</span>
        </h2>
      </Reveal>

      {DOCTORS.map((doctor, i) => (
        <Reveal key={doctor.slug} className={styles.item}>
          <DoctorProfile doctor={doctor} reversed={i % 2 === 1} />
        </Reveal>
      ))}
    </section>
  );
}
