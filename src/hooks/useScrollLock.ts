import { useEffect } from 'react'

/**
 * Stops the page scrolling while `locked` is true (e.g. while a modal dialog is open).
 * It adds .scroll-locked to <html> (see global.css): overflow hidden, which keeps the
 * current scroll position, so nothing jumps when the lock is lifted.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const root = document.documentElement
    root.classList.add('scroll-locked')
    return () => root.classList.remove('scroll-locked')
  }, [locked])
}
