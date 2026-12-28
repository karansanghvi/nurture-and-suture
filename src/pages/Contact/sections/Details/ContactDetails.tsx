import Reveal from '../../../../components/ui/Reveal'
import { ClockIcon, MapPinIcon, PhoneIcon } from '../../../../components/ui/icons'
import { CLINIC, CLINIC_HOURS_ROWS } from '../../../../data/clinic'
import BookingForm from '../../../../features/booking/BookingForm'
import styles from './ContactDetails.module.css'

/*
 * The contact grid: call / visit / hours cards on the left, the booking form on the right.
 * Under ~1000px the form wraps below the cards.
 */
export default function ContactDetails() {
  return (
    <section aria-label="Contact details and appointment request" className={`container ${styles.grid}`}>
      <div className={styles.cards}>
        {/* 1. Call: the whole card is the tel: link */}
        <Reveal>
          <a href={CLINIC.phone.href} className={`lift ${styles.call}`}>
            <span className={styles.callTile} aria-hidden="true">
              <PhoneIcon size={28} />
            </span>
            <span className={styles.callText}>
              <span className={styles.callEyebrow}>Call the clinic</span>
              <span className={`h ${styles.number}`}>{CLINIC.phone.display}</span>
            </span>
            <span className={`arr ${styles.callArr}`} aria-hidden="true">→</span>
          </a>
        </Reveal>

        {/* 2. Visit */}
        <Reveal className={styles.card} delay={80}>
          <span className={`tone-peach ${styles.tile} ${styles.peachTile}`} aria-hidden="true">
            <MapPinIcon size={26} />
          </span>
          <div className={styles.body}>
            <h2 className={`${styles.eyebrow} ${styles.peachText}`}>Visit us</h2>
            <address className={styles.address}>
              {CLINIC.address.line1}
              <br />
              {CLINIC.address.line2}
            </address>
            <p className={styles.landmark}>{CLINIC.address.landmark}</p>
            <a href={CLINIC.address.directionsUrl} target="_blank" rel="noopener noreferrer" className={styles.directions}>
              Get directions<span className="sr-only"> (opens in a new tab)</span>{' '}
              <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        {/* 3. Hours (rows from CLINIC_HOURS in clinic.ts) */}
        <Reveal className={styles.card} delay={160}>
          <span className={`tone-butter ${styles.tile} ${styles.butterTile}`} aria-hidden="true">
            <ClockIcon size={26} />
          </span>
          <div className={styles.body}>
            <h2 className={`${styles.eyebrow} ${styles.butterText}`}>Clinic hours</h2>
            <dl className={styles.hours}>
              {CLINIC_HOURS_ROWS.map(({ label, value, closed }) => (
                <div key={label} className={styles.row}>
                  <dt>{label}</dt>
                  <dd className={closed ? styles.closed : undefined}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <BookingForm className={styles.form} />
    </section>
  )
}
