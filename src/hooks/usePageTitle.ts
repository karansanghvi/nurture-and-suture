import { useEffect } from 'react'
import { CLINIC } from '../data/clinic'

const DEFAULT_TITLE = `${CLINIC.name} | ${CLINIC.subtitle}`

/** Sets document.title to "<title> | Nurture & Suture", or the site default when no title is given. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${CLINIC.name}` : DEFAULT_TITLE
  }, [title])
}
