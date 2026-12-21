import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import styles from './Reveal.module.css'

interface RevealProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  /** Element to render, e.g. 'section', 'li', 'h2'. Defaults to 'div'. */
  as?: ElementType
  /** Delay before the rise-in starts, in ms (useful for staggering siblings). */
  delay?: number
  className?: string
}

/**
 * Fades + rises its children into place the first time they scroll into view.
 * Uses IntersectionObserver, so it works in every browser (including Firefox).
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className,
  style,
  ...rest
}: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>()

  const classes = [styles.reveal, inView && styles.visible, className].filter(Boolean).join(' ')

  // The delay is a per-instance value, so it's passed as a CSS variable (the one
  // allowed kind of inline style). Only set it when needed.
  const mergedStyle = delay
    ? ({ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties)
    : style

  return (
    <Tag ref={ref} className={classes} style={mergedStyle} {...rest}>
      {children}
    </Tag>
  )
}
