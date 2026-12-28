import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { bookingFormPath, NAV_ITEMS } from '../../data/nav'
import { useHeightVar } from '../../hooks/useHeightVar'
import logo from '../../nurture-suture-assets/brand/nurture-and-suture-logo.png'
import styles from './Header.module.css'

const MOBILE_NAV_ID = 'mobile-nav'

/** True once the page has scrolled past `offset` px. */
function useScrolled(offset = 10) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > offset)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return scrolled
}

/** NavLink passes { isActive } to className, so the active page gets the highlight. */
const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link

export default function Header() {
  const { pathname } = useLocation()
  const scrolled = useScrolled()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  // Publishes the header's height as --header-h on <html>, for things that stick under it.
  const headerRef = useHeightVar<HTMLElement>('--header-h', 'root')

  // We store *which page* the menu was opened on, not a plain boolean.
  // When the route changes, pathname no longer matches, so the menu closes by
  // itself, with no effect needed to reset it.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null)
  const open = openOnPath === pathname
  const closeMenu = () => setOpenOnPath(null)

  // While the menu is open: lock page scroll, close on Escape, and close if the
  // window grows to desktop width (where the panel is hidden).
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenOnPath(null)
        menuButtonRef.current?.focus() // give focus back to the toggle
      }
    }

    const desktop = window.matchMedia('(min-width: 1025px)')
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpenOnPath(null)
    }

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onDesktop)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={`${styles.bar} ${scrolled ? styles.scrolled : ''}`}>
        <Link to="/" className={styles.brand}>
          {/* alt="" because the visible clinic name right next to it already names the link. */}
          <img src={logo} alt="" width={57} height={44} className={styles.logo} />
          <span className={`h ${styles.name}`}>Nurture &amp; Suture</span>
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          <ul role="list" className={styles.links}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                {/* `end` on Home so "/" isn't marked active on every page. */}
                <NavLink to={item.to} end={item.to === '/'} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link to={bookingFormPath()} className={styles.cta}>
          Book appointment <span className="arr" aria-hidden="true">→</span>
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className={`${styles.menuButton} ${open ? styles.menuOpen : ''}`}
          aria-expanded={open}
          aria-controls={MOBILE_NAV_ID}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpenOnPath(open ? null : pathname)}
        >
          {/* Three bars that morph into an × when open (see .menuOpen in the CSS). */}
          <span className={styles.bars} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* `hidden` removes the closed panel from view, tab order and screen readers. */}
      <div id={MOBILE_NAV_ID} className={styles.panel} hidden={!open}>
        <nav aria-label="Main">
          <ul role="list" className={styles.panelLinks}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                {/* onClick also closes the menu when tapping the link to the page you're already on. */}
                <NavLink to={item.to} end={item.to === '/'} className={linkClass} onClick={closeMenu}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to={bookingFormPath()} className={`${styles.cta} ${styles.panelCta}`} onClick={closeMenu}>
            Book appointment <span className="arr" aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
