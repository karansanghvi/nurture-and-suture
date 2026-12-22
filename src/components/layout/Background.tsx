import type { CSSProperties } from 'react'
import styles from './Background.module.css'

export type BackgroundVariant = 'home' | 'inner'

type BlobName = 'mint' | 'peach' | 'blue' | 'butter'

/** Blob order, top to bottom of the page. Size, side, colour and opacity live in the CSS module. */
const BLOBS: readonly BlobName[] = ['mint', 'peach', 'blue', 'butter']

/**
 * Vertical position of each blob, as a % of the page height, per page type.
 * Percentages follow the page as it gets taller on phones, so each blob stays behind
 * the same section at every width. Keep the last one at ≤ ~76% so it ends above
 * the opaque footer (the footer is roughly the last 11% of the page).
 * Home: mint behind Services, peach behind Doctors, blue behind Why us, butter behind Community.
 */
const BLOB_TOPS: Record<BackgroundVariant, Record<BlobName, number>> = {
  home: { mint: 20.5, peach: 40, blue: 56.7, butter: 70.4 },
  inner: { mint: 17.5, peach: 37, blue: 58.5, butter: 76 },
}

interface BackgroundProps {
  variant: BackgroundVariant
}

/**
 * Decorative page backdrop: base colour, dot grid and four drifting blobs.
 * Sits behind everything (z-index -1) inside Layout, which creates the stacking context.
 */
export default function Background({ variant }: BackgroundProps) {
  return (
    <div className={styles.background} aria-hidden="true">
      {BLOBS.map((name) => (
        <span
          key={name}
          className={`${styles.blob} ${styles[name]}`}
          // `top` changes with the variant, so it's the one inline (dynamic) value.
          style={{ '--top': `${BLOB_TOPS[variant][name]}%` } as CSSProperties}
        />
      ))}
    </div>
  )
}
