import { useEffect } from 'react';
import { FaqAndFooter } from './components/FaqAndFooter';
import { FeatureBlocks } from './components/FeatureBlocks';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PossibilitiesAndComparison } from './components/PossibilitiesAndComparison';
import { Pricing } from './components/Pricing';
import { StatsAndShifts } from './components/StatsAndShifts';
import { Testimonials } from './components/Testimonials';

export function App() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsAndShifts />
        <FeatureBlocks />
        <PossibilitiesAndComparison />
        <Testimonials />
        <Pricing />
        <FaqAndFooter />
      </main>
    </>
  );
}

export default App;
