import { Link } from 'react-router-dom'
import Placeholder from '../components/ui/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <Placeholder title="Page not found" blocks={12}>
      <p>
        We couldn&apos;t find that page. <Link to="/">Go back home</Link>.
      </p>
    </Placeholder>
  )
}
