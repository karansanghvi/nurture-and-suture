import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Background from './Background'
import ChatLauncher from './ChatLauncher'
import Footer from './Footer'
import Header from './Header'
import ScrollProgress from './ScrollProgress'
import styles from './Layout.module.css'

/**
 * Page Y to scroll to so `el` lands just below the sticky header: its layout
 * position minus its scroll-margin-top. offsetTop ignores transforms, so an
 * element still lowered by <Reveal> (translateY before it rises in) is not
 * overshot, as scrollIntoView() would.
 */
function anchorTop(el: HTMLElement) {
  let y = 0
  for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop
  return y - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
}

/** Shell shared by every page: backdrop, header, page content (<Outlet />), footer, chat. */
export default function Layout() {
  const { pathname, hash } = useLocation()

  // BrowserRouter keeps the old scroll position on navigation. On a path or hash
  // change: with a #hash, scroll to that element (its scroll-margin-top keeps it
  // clear of the sticky header; see anchorTop), smoothly unless the user prefers reduced motion;
  // otherwise jump to the top. (Query-only changes don't scroll.)
  // Child effects run before this one, so the new page's elements already exist.
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: anchorTop(target), behavior: reduce ? 'auto' : 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <div className={styles.layout}>
      {/* First focusable element: lets keyboard users jump past the header. */}
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>

      <ScrollProgress />
      <Background variant={pathname === '/' ? 'home' : 'inner'} />
      <Header />

      {/* tabIndex -1 so the skip link can move focus here. */}
      <main id="main" tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>

      <Footer />
      <ChatLauncher />
    </div>
  )
}
