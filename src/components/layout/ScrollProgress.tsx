import { useEffect, useRef } from 'react'
import styles from './ScrollProgress.module.css'

/** CSS can drive the bar by itself where scroll timelines exist (and motion is allowed). */
function cssCanDriveBar() {
  return (
    CSS.supports('animation-timeline: scroll()') &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Thin coral bar at the top of the viewport that fills as the page scrolls.
 * Chrome/Edge: pure CSS (animation-timeline: scroll(root)).
 * Firefox/Safari (and reduced motion): a passive scroll listener writes --progress (0–1).
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar || cssCanDriveBar()) return

    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      bar.style.setProperty('--progress', progress.toFixed(4))
    }

    // Scroll events fire many times per frame; rAF batches them into one update per frame.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // The page height changes on route changes and as images load, so watch it too.
    const resizeObserver = new ResizeObserver(schedule)
    resizeObserver.observe(document.body)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      resizeObserver.disconnect()
    }
  }, [])

  return <div ref={barRef} className={styles.bar} aria-hidden="true" />
}
