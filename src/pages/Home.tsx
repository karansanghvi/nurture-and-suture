import Placeholder from '../components/ui/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle() // site default: "Nurture & Suture | Surgical & Paediatric Clinic"
  return <Placeholder title="Home" blocks={14} />
}
