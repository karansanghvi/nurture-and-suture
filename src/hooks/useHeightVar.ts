import { useEffect, useRef } from 'react'

/**
 * Keeps a CSS variable equal to an element's height in px (border box), so CSS can
 * place things relative to it, e.g. a sticky bar just under the sticky header.
 *
 * scope 'root' writes the variable on <html> (whole site); 'parent' on the element's
 * parent (that subtree only). It is removed again on unmount.
 * No React state: a resize writes the variable directly, so nothing re-renders.
 */
export function useHeightVar<T extends HTMLElement>(name: `--${string}`, scope: 'root' | 'parent') {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    const host = scope === 'root' ? document.documentElement : el?.parentElement
    if (!el || !host) return

    // Fires once straight away, then on every size change (fonts loading, breakpoints).
    const observer = new ResizeObserver(() => host.style.setProperty(name, `${el.offsetHeight}px`))
    observer.observe(el, { box: 'border-box' })

    return () => {
      observer.disconnect()
      host.style.removeProperty(name)
    }
  }, [name, scope])

  return ref
}
