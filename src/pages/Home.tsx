import Hero from '../pages/Home/sections/Hero/Hero';
import Marquee from './Home/sections/Marquee/Marquee';
import ServicesBento from './Home/sections/Services/ServicesBento';
import DoctorsSection from './Home/sections/Doctors/DoctorsSection';
import WhyUsSection from './Home/sections/WhyUs/WhyUsSection';
import CommunitySection from './Home/sections/Community/CommunitySection';
import CtaSection from './Home/sections/Cta/CtaSection';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServicesBento />
      <DoctorsSection />
      <WhyUsSection />
      <CommunitySection />
      <CtaSection />
    </>
  );
}