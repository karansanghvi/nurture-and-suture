import Reveal from '../../../../components/ui/Reveal'
import { CLINIC } from '../../../../data/clinic'
import styles from './MapSection.module.css'

/*
 * Google Maps embed of the clinic's address, with a small name/address card over its
 * bottom-left corner. The embed draws its own pin, so there's no fake one here.
 */
export default function MapSection() {
  return (
    <section aria-label="Map" className={`container ${styles.section}`}>
      <Reveal className={styles.panel}>
        <iframe
          className={styles.map}
          src={CLINIC.address.mapEmbedUrl}
          title={`Map showing ${CLINIC.name} Clinic`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        {/* Clicks pass through the card (pointer-events: none), so the map under it still works. */}
        <div className={styles.overlay}>
          <p className={`h ${styles.name}`}>{CLINIC.name} Clinic</p>
          <p className={styles.line}>{CLINIC.address.oneLine}</p>
        </div>
      </Reveal>
    </section>
  )
}
