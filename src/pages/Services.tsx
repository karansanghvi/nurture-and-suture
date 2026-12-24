import StitchedCta from '../components/ui/StitchedCta'
import { CLINIC } from '../data/clinic'
import { SERVICES } from '../data/services'
import { usePageTitle } from '../hooks/usePageTitle'
import ServiceCatalogue from './Services/sections/Catalogue/ServiceCatalogue'
import ServicesHero from './Services/sections/Hero/ServicesHero'

const DESCRIPTION = `${SERVICES.length} surgical and paediatric services at ${CLINIC.name}, ${CLINIC.address.area}: laparoscopic, hernia, thyroid, varicose vein and piles surgery, plus vaccinations, allergy and asthma care, lactation and nutrition for children.`

export default function Services() {
  usePageTitle('Services', DESCRIPTION)

  return (
    <>
      <ServicesHero />
      <ServiceCatalogue />
      <StitchedCta
        titleId="services-cta-title"
        heading={
          <>
            {/* nbsp keeps "you need?" together, so "need?" isn't left alone on a line */}
            Not sure which service you&nbsp;need?
            <br />
            <span>Talk to us first.</span>
          </>
        }
      />
    </>
  )
}
