import { useParams } from 'react-router-dom'
import StitchedCta from '../components/ui/StitchedCta'
import { bookingPath, getService, type KnownService } from '../data/services'
import { usePageTitle } from '../hooks/usePageTitle'
import NotFound from './NotFound'
import ServiceBody from './ServiceDetail/sections/Body/ServiceBody'
import ServiceHero from './ServiceDetail/sections/Hero/ServiceHero'
import RelatedServices from './ServiceDetail/sections/Related/RelatedServices'
import tone from './ServiceDetail/serviceTone.module.css'

/** /services/:slug. An unknown slug shows the site's Not found page (the URL stays as typed). */
export default function ServiceDetail() {
  const service = getService(useParams().slug ?? '')
  if (!service) return <NotFound />

  // key: a new service (e.g. via Related) remounts the page, so its sections reveal afresh.
  return <ServicePage key={service.slug} service={service} />
}

function ServicePage({ service }: { service: KnownService }) {
  usePageTitle(service.title, service.summary)
  const { detail } = service

  return (
    // The one category class: sets the colour variables every section below uses.
    <div className={tone[service.category]}>
      <ServiceHero service={service} />
      {detail && <ServiceBody detail={detail} category={service.category} />}
      <RelatedServices slug={service.slug} />
      <StitchedCta
        size="lg"
        titleId="service-cta-title"
        bookTo={bookingPath(service)}
        heading={
          <>
            {detail?.cta.lead ?? `Have a question about ${service.title}?`}
            <br />
            <span>{detail?.cta.accent ?? 'Talk to us first.'}</span>
          </>
        }
      />
    </div>
  )
}
