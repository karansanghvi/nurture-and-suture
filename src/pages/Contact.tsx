import Placeholder from '../components/ui/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Contact() {
  usePageTitle('Contact')
  return <Placeholder title="Contact" blocks={12} />
}
