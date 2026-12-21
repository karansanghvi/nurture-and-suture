export interface NavItem {
  label: string
  to: string
}

/** Main site navigation, used by the Header and the Footer. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Programs', to: '/programs' },
  { label: 'Social Work', to: '/social-work' },
  { label: 'Contact', to: '/contact' },
]
