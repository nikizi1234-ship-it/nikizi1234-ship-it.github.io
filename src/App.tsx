import {useEffect, useState} from 'react';
import {Achievements} from './components/Achievements';
import {AmbientLayer} from './components/AmbientLayer';
import {Footer, Header} from './components/Chrome';
import {Contacts} from './components/Contacts';
import {Hero} from './components/Hero';
import {Projects} from './components/Projects';
import {Services} from './components/Services';
import {Skills} from './components/Skills';
import {Starfield} from './components/Starfield';
import {TelegramBanner} from './components/TelegramBanner';
import {useReducedMotion} from './hooks/useReducedMotion';
import {startScroll} from './lib/scroll';

export default function App() {
  const reduced = useReducedMotion();
  const [bgIntensity, setBgIntensity] = useState(0.65);

  useEffect(() => startScroll(reduced), [reduced]);

  return (
    <>
      <Starfield intensity={bgIntensity} />
      <AmbientLayer intensity={bgIntensity} />
      <Header />
      <main className="relative z-10">
        <Hero bgIntensity={bgIntensity} onBgIntensityChange={setBgIntensity} />
        <Skills />
        <Services />
        <Projects />
        <Achievements />
        <TelegramBanner />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
