import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ClosingSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.from(content, {
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top 40%',
          scrub: 1,
        },
        scale: 0.9,
        opacity: 0,
        ease: 'power2.out',
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-dark to-primary-darker"
    >
      <div ref={contentRef} className="max-w-4xl mx-auto px-6 text-center space-y-12">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Ready to Break Through <br />
            <span className="text-gradient">Your Limits?</span>
          </h2>
          <p className="text-lg md:text-xl font-sans text-gray-300 max-w-2xl mx-auto">
            Join us on a journey where innovation knows no bounds and creativity 
            shapes tomorrow's possibilities.
          </p>
        </div>

        <div>
          <button
            className="group relative px-12 py-5 bg-gradient-to-r from-accent-cyan to-accent-magenta rounded-full font-bold text-lg md:text-xl text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-accent-cyan/50"
          >
            <span className="relative z-10">Explore More</span>
            
            <div className="absolute inset-0 bg-gradient-to-r from-accent-magenta to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        <div className="pt-20 border-t border-white/10 space-y-4">
          <p className="text-sm uppercase tracking-widest text-gray-500">
            Zero Limits © 2025
          </p>
          <p className="text-xs text-gray-600 font-sans">
            A cinematic experience crafted with precision and passion
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;
