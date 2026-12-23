import { usePageTitle } from '../hooks/usePageTitle'
import AboutHero from './About/sections/Hero/AboutHero'
import StatsPanel from './About/sections/Stats/StatsPanel'
import DoctorsProfiles from './About/sections/Doctors/DoctorsProfiles'
import AffiliationsMedia from './About/sections/Affiliations/AffiliationsMedia'
import ValuesSection from './About/sections/Values/ValuesSection'
import StitchedCta from '../components/ui/StitchedCta'
import { CLINIC, DOCTORS } from '../data/clinic'

const [surgeon, paediatrician] = DOCTORS
const DESCRIPTION = `Meet ${surgeon.name} and ${paediatrician.name}, the surgeon and paediatrician behind ${CLINIC.name}, a family clinic in ${CLINIC.address.area}.`

export default function About() {
  usePageTitle('About', DESCRIPTION)

  return (
    <>
      <AboutHero />
      <StatsPanel />
      <DoctorsProfiles />
      <AffiliationsMedia />
      <ValuesSection />
      <StitchedCta
        size="lg"
        titleId="about-cta-title"
        heading={
          <>
            Ready to meet us?
            <br />
            <span>We&apos;re here for your family.</span>
          </>
        }
      />
    </>
  )
}
