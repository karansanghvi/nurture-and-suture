import StitchedCta from '../components/ui/StitchedCta'
import { CLINIC } from '../data/clinic'
import { bookingFormPath } from '../data/nav'
import { usePageTitle } from '../hooks/usePageTitle'
import ProgramCatalogue from './Programs/sections/Catalogue/ProgramCatalogue'
import ProgramsHero from './Programs/sections/Hero/ProgramsHero'

const DESCRIPTION = `Talks, camps and workshops by the doctors of ${CLINIC.name}: CPR and first aid training, school health camps, adolescent health and nutrition talks, and sessions for doctors and nurses across Mumbai.`

export default function Programs() {
  usePageTitle('Programs', DESCRIPTION)

  return (
    <>
      <ProgramsHero />
      <ProgramCatalogue />
      <StitchedCta
        titleId="programs-cta-title"
        size="lg"
        heading={
          <>
            Want a health talk at your school?
            <br />
            {/* nbsp keeps "with us." together, so "us." isn't left alone on a line */}
            <span>Get in touch with&nbsp;us.</span>
          </>
        }
        bookTo={bookingFormPath({ topic: 'talk' })}
        bookLabel="Contact us"
      />
    </>
  )
}
