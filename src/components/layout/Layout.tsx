import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Background from './Background'
import ChatLauncher from './ChatLauncher'
import Footer from './Footer'
import Header from './Header'
import ScrollProgress from './ScrollProgress'
import styles from './Layout.module.css'

/** Shell shared by every page: backdrop, header, page content (<Outlet />), footer, chat. */
export default function Layout() {
  const { pathname } = useLocation()

  // BrowserRouter keeps the old scroll position on navigation, so jump to the top
  // whenever the path changes. (Hash or query changes on the same page don't scroll.)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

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
