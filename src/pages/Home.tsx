import Hero from '../pages/Home/sections/Hero/Hero';
import Marquee from './Home/sections/Marquee/Marquee';
import ServicesBento from './Home/sections/Services/ServicesBento';
import DoctorsSection from './Home/sections/Doctors/DoctorsSection';
import WhyUsSection from './Home/sections/WhyUs/WhyUsSection';
import CommunitySection from './Home/sections/Community/CommunitySection';
import StitchedCta from '../components/ui/StitchedCta';
import { CLINIC } from '../data/clinic';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServicesBento />
      <DoctorsSection />
      <WhyUsSection />
      <CommunitySection />
      <StitchedCta
        titleId="cta-title"
        heading={<>Your family&apos;s health, <span>stitched with care.</span></>}
        subline={`${CLINIC.hours} · Evenings by appointment`}
      />
    </>
  );
}