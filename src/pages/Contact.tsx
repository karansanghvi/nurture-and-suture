import { CLINIC } from '../data/clinic'
import { usePageTitle } from '../hooks/usePageTitle'
import ContactDetails from './Contact/sections/Details/ContactDetails'
import ContactHero from './Contact/sections/Hero/ContactHero'
import MapSection from './Contact/sections/Map/MapSection'

const DESCRIPTION = `Call ${CLINIC.name} on ${CLINIC.phone.display}, request an appointment on WhatsApp, or visit the clinic at ${CLINIC.address.oneLine}. ${CLINIC.hours}.`

export default function Contact() {
  usePageTitle('Contact', DESCRIPTION)

  return (
    <>
      <ContactHero />
      <ContactDetails />
      <MapSection />
    </>
  )
}
