import { useEffect } from 'react'
import { CLINIC } from '../data/clinic'

const DEFAULT_TITLE = `${CLINIC.name} | ${CLINIC.subtitle}`

/**
 * Sets document.title to "<title> | Nurture & Suture", or the site default when no title is given.
 * With a description, also sets <meta name="description"> while the page is shown, and puts
 * back the previous one (index.html's default) when it unmounts.
 */
export function usePageTitle(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${CLINIC.name}` : DEFAULT_TITLE
  }, [title])

  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!description || !meta) return
    const previous = meta.content
    meta.content = description
    return () => {
      meta.content = previous
    }
  }, [description])
}
