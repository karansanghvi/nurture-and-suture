import { useParams } from 'react-router-dom'
import Placeholder from '../components/ui/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

/** "general-surgery" → "General Surgery". Temporary until services come from data. */
function slugToTitle(slug: string) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
}

export default function ServiceDetail() {
  const { slug = '' } = useParams()
  const title = slugToTitle(slug) || 'Service'
  usePageTitle(title)
  return <Placeholder title={title} blocks={12} />
}
