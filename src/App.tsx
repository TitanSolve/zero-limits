import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from './components/HeroSection';
import NarrativeSection from './components/NarrativeSection';
import FeaturesSection from './components/FeaturesSection';
import HighlightScene from './components/HighlightScene';
import ClosingSection from './components/ClosingSection';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    ScrollTrigger.config({
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="relative bg-primary-dark">
      <HeroSection />
      <NarrativeSection />
      <FeaturesSection />
      <HighlightScene />
      <ClosingSection />
    </div>
  );
}

export default App;
