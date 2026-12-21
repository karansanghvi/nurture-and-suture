import { useEffect, useRef, useState, type RefObject } from 'react'

export interface UseInViewOptions {
  /** How much of the element (0–1) must be visible to count as "in view". */
  threshold?: number
  /** Grows/shrinks the viewport box, CSS-margin style. The default negative bottom
   *  margin means elements trigger a little after they peek above the fold. */
  rootMargin?: string
  /** If true (default), stop observing after the first time it comes into view. */
  once?: boolean
}

/**
 * Reports whether an element is in the viewport, using IntersectionObserver.
 * This is the cross-browser fallback for scroll-driven CSS (animation-timeline).
 *
 *   const [ref, inView] = useInView<HTMLDivElement>()
 *   <div ref={ref} className={inView ? 'visible' : ''} />
 */
export function useInView<T extends Element = HTMLElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -10% 0px',
  once = true,
}: UseInViewOptions = {}): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)

  // With no IntersectionObserver (very old browsers), start "in view" so content is never hidden.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, inView]
}
