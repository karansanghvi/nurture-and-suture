// TEMPORARY (Phase 1): stand-in page content so the background, progress bar and
// Reveal can be tested. Each page swaps this for real sections as it gets built.
import type { ReactNode } from 'react'
import Reveal from './Reveal'
import styles from './Placeholder.module.css'

interface PlaceholderProps {
  title: string
  /** Number of 320px blocks (each ~352px with spacing). */
  blocks: number
  children?: ReactNode
}

export default function Placeholder({ title, blocks, children }: PlaceholderProps) {
  return (
    <section className="container">
      <h1 className={`h ${styles.title}`}>{title}</h1>
      {children}
      {Array.from({ length: blocks }, (_, i) => (
        // Alternate a small delay so neighbouring blocks don't rise in lock-step.
        <Reveal key={i} className={styles.block} delay={i % 2 ? 120 : 0}>
          {title}: section {i + 1}
        </Reveal>
      ))}
    </section>
  )
}
