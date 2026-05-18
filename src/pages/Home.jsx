import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import HowItWorks from '../components/sections/HowItWorks';
import Engage from '../components/sections/Engage';
import Events from '../components/sections/Events';
import Programs from '../components/sections/Programs';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <HowItWorks />
      <Engage />
      <Events />
      <Programs />
      <Contact />
    </main>
  );
}
