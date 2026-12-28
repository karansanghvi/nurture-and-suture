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

/** id of the booking form on the Contact page. */
export const BOOKING_FORM_ID = 'book'

/**
 * Link to the Contact page's booking form, with optional prefill values, e.g.
 * bookingFormPath({ doctor: 'parthiv-sanghvi' }) → '/contact?doctor=parthiv-sanghvi#book'.
 * Every "Book" link uses this: the #book makes it land on the form itself, which on a
 * phone is below the hero and the contact cards. (Prefill params: features/booking/prefill.ts)
 */
export function bookingFormPath(params?: Record<string, string>): string {
  const query = params ? `?${new URLSearchParams(params)}` : ''
  return `/contact${query}#${BOOKING_FORM_ID}`
}
