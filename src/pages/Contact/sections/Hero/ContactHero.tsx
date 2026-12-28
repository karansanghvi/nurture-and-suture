import PillBadge from '../../../../components/ui/PillBadge'
import { CLINIC } from '../../../../data/clinic'
import styles from './ContactHero.module.css'

/*
 * Contact hero: badge, headline and stitch line on the left, a short intro on the right.
 * No Reveal: it's the first thing on screen, so fading it in would only delay it.
 */
export default function ContactHero() {
  return (
    <section aria-labelledby="contact-title" className={`container ${styles.hero}`}>
      <div className={styles.copy}>
        <PillBadge tag="Contact us" tone="mint" className={styles.badge}>
          {CLINIC.address.area}
        </PillBadge>

        <h1 id="contact-title" className={`h ${styles.title}`}>
          We&apos;re here
          <br />
          <span className={styles.aqua}>when you need us</span>
          <span className={styles.coral}>.</span>
        </h1>

        {/* Same as the other heroes: 14 + 14 dashes so the global .stitch march (28px)
            loops without a jump. */}
        <svg className={styles.stitchLine} width="260" height="14" viewBox="0 0 260 14" aria-hidden="true">
          <path className="stitch" d="M2 7 H258" strokeWidth="3" strokeLinecap="round" strokeDasharray="14 14" />
        </svg>
      </div>

      <p className={styles.lead}>
        Call the clinic, request an appointment online, or visit us at D Square on Dadabhai Road.
      </p>
    </section>
  )
}
