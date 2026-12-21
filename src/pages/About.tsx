import Placeholder from '../components/ui/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function About() {
  usePageTitle('About')
  return <Placeholder title="About" blocks={12} />
}
