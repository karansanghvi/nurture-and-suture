import type { CSSProperties } from 'react'
import styles from './Background.module.css'

export type BackgroundVariant = 'home' | 'inner'

type BlobName = 'mint' | 'peach' | 'blue' | 'butter'

/** Blob order, top to bottom of the page. Size, side, colour and opacity live in the CSS module. */
const BLOBS: readonly BlobName[] = ['mint', 'peach', 'blue', 'butter']

/**
 * Vertical position (px from the top of the page) of each blob, per page type.
 * Home is taller, so its blobs sit lower.
 */
const BLOB_TOPS: Record<BackgroundVariant, Record<BlobName, number>> = {
  home: { mint: 1050, peach: 2250, blue: 3700, butter: 4500 },
  inner: { mint: 900, peach: 1900, blue: 3000, butter: 3900 },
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
          style={{ '--top': `${BLOB_TOPS[variant][name]}px` } as CSSProperties}
        />
      ))}
    </div>
  )
}
