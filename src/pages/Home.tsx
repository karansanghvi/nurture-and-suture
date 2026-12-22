import Hero from '../pages/Home/sections/Hero/Hero';
import Marquee from './Home/sections/Marquee/Marquee';
import ServicesBento from './Home/sections/Services/ServicesBento';
import DoctorsSection from './Home/sections/Doctors/DoctorsSection';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServicesBento />
      <DoctorsSection />
    </>
  );
}