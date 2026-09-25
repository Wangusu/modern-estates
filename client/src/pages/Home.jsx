import Hero from '../components/Hero';
import ServicesGrid from '../components/ServicesGrid';
import RenderVsExecution from '../components/RenderVsExecution';
import WhyChooseUs from '../components/WhyChooseUs';
import FeaturedProperties from '../components/FeaturedProperties';
import Stats from '../components/Stats';
import Pillars from '../components/Pillars';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <RenderVsExecution />
      <WhyChooseUs />
      <FeaturedProperties />
      <Stats />
      <Pillars />
      <CTA />
    </>
  );
}