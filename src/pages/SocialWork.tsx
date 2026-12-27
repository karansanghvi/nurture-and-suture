import StitchedCta from '../components/ui/StitchedCta'
import { CLINIC } from '../data/clinic'
import { usePageTitle } from '../hooks/usePageTitle'
import DonationsSection from './SocialWork/sections/Donations/DonationsSection'
import SocialWorkHero from './SocialWork/sections/Hero/SocialWorkHero'
import MediaSection from './SocialWork/sections/Media/MediaSection'
import VaccinesSection from './SocialWork/sections/Vaccines/VaccinesSection'

const DESCRIPTION = `Social work by the doctors of ${CLINIC.name}, Mumbai: the government MR vaccine campaign at the clinic and in schools, blood and PPE kit donations, and health advice on national TV.`

export default function SocialWork() {
  usePageTitle('Social Work', DESCRIPTION)

  return (
    <>
      <SocialWorkHero />
      <VaccinesSection />
      <DonationsSection />
      <MediaSection />
      <StitchedCta
        titleId="social-work-cta-title"
        size="lg"
        heading={
          <>
            Care that reaches <span>beyond our&nbsp;clinic.</span>
          </>
        }
      />
    </>
  )
}
