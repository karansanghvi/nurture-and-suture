import Placeholder from '../components/ui/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Programs() {
  usePageTitle('Programs')
  return <Placeholder title="Programs" blocks={12} />
}
