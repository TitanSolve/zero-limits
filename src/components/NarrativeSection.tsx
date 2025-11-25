import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NarrativeSection = () => {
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
          start: 'top 80%',
          end: 'top 40%',
          scrub: 1,
        },
        y: 60,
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
      className="relative py-32 md:py-40 bg-gradient-to-b from-primary-darker to-primary-dark"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div ref={contentRef} className="space-y-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-widest text-accent-cyan font-medium">
              The Journey
            </p>
            <h2 className="text-h3-desktop md:text-h2-desktop font-bold leading-tight">
              Beyond Conventional Boundaries
            </h2>
          </div>
          
          <div className="space-y-6 text-gray-300 font-sans text-lg leading-relaxed">
            <p>
              In a world constrained by limits, we dare to imagine the impossible. 
              Zero Limits represents a philosophy of boundless innovation, where 
              creativity meets cutting-edge technology.
            </p>
            <p>
              This is more than a concept—it's a movement. A commitment to push 
              beyond what's known, to explore uncharted territories of human potential 
              and digital transformation.
            </p>
            <p className="text-xl font-medium text-white">
              The future belongs to those who refuse to be confined.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NarrativeSection;
