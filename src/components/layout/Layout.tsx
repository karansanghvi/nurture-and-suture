import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import Background from './Background'
import ChatLauncher from './ChatLauncher'
import Footer from './Footer'
import Header from './Header'
import ScrollProgress from './ScrollProgress'
import { scrollToAnchor } from './anchorScroll'
import styles from './Layout.module.css'

/** Shell shared by every page: backdrop, header, page content (<Outlet />), footer, chat. */
export default function Layout() {
  const { pathname, hash, key, state } = useLocation()

  // A page that handles the scroll itself can navigate with state { keepScroll: true }
  // (e.g. the Services filter). Ignored on Back/Forward (POP), which scroll as usual.
  const navigationType = useNavigationType()
  const keepScroll = navigationType !== 'POP' && (state as { keepScroll?: boolean } | null)?.keepScroll === true
  // Pathname of the previous navigation (read and written only in the effect below).
  const prevPathnameRef = useRef<string | null>(null)

  // BrowserRouter keeps the old scroll position on navigation. On every navigation
  // (`key` changes even when a link to the current URL is clicked again): with a #hash,
  // scroll to that element (its scroll-margin-top keeps it clear of the sticky header;
  // see anchorTop), smoothly unless the user prefers reduced motion; otherwise jump to the top.
  // Child effects run before this one, so the new page's elements already exist.
  useEffect(() => {
    const samePage = prevPathnameRef.current === pathname
    prevPathnameRef.current = pathname
    if (keepScroll) return
    // Back/Forward that only changes the ?query on the same page (e.g. closing the
    // Programs dialog with Back) is a change of view, not a new page: keep the scroll.
    if (navigationType === 'POP' && samePage && !hash) return
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) scrollToAnchor(target)
    else window.scrollTo(0, 0)
  }, [pathname, hash, key, keepScroll, navigationType])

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
