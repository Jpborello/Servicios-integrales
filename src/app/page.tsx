import Hero from '@/components/Hero';
import Services from '@/components/Services';
import HowWeWork from '@/components/HowWeWork';
import Clients from '@/components/Clients';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <HowWeWork />
      <Clients />
      <Gallery />
      <About />
      <Contact />
    </>
  );
}
