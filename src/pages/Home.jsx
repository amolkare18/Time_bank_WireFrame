import Hero from '../components/sections/Hero';
import DemoVideo from '../components/sections/DemoVideo';
import About from '../components/sections/About';
import HowItWorks from '../components/sections/HowItWorks';
import Engage from '../components/sections/Engage';
import Events from '../components/sections/Events';
import Programs from '../components/sections/Programs';
import Contact from '../components/sections/Contact';
import FAQ from '../components/sections/FAQ';

export default function Home() {
  return (
    <main>
      <Hero />
      <DemoVideo />
      <About />
      <HowItWorks />
      <Engage />
      <Events />
      <Programs />
      <FAQ />
      <Contact />
    </main>
  );
}
