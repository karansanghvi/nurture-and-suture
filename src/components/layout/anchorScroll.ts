/**
 * Page Y to scroll to so `el` lands just below the sticky header: its layout
 * position minus its scroll-margin-top. offsetTop ignores transforms, so an
 * element still lowered by <Reveal> (translateY before it rises in) is not
 * overshot, as scrollIntoView() would.
 */
export function anchorTop(el: HTMLElement) {
  let y = 0
  for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop
  return y - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
}

/** Scroll the window to `el` (see anchorTop): smoothly, or instantly under reduced motion. */
export function scrollToAnchor(el: HTMLElement) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: anchorTop(el), behavior: reduce ? 'auto' : 'smooth' })
}
