import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const visual = visualRef.current;
    const overlay = overlayRef.current;

    if (!section || !headline || !subheadline || !visual || !overlay) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=200%', 
          scrub: 1,
          pin: true,
        },
      });

      tl.to(headline, {
        y: -100,
        opacity: 0,
        ease: 'power2.inOut',
      }, 0);
      tl.to(subheadline, {
        y: -80,
        opacity: 0,
        ease: 'power2.inOut',
      }, 0.1);

      tl.to(visual, {
        scale: 1.2,
        opacity: 0.3,
        ease: 'power2.inOut',
      }, 0);

      tl.to(overlay, {
        opacity: 0.9,
        ease: 'power2.inOut',
      }, 0);
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        ref={visualRef}
        className="absolute inset-0 z-0"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue via-accent-purple to-accent-magenta opacity-60 animate-pulse" 
             style={{ animationDuration: '8s' }} />
        <div className="absolute inset-0 bg-gradient-to-tl from-accent-cyan via-primary-darker to-primary-dark opacity-70" />
      </div>

      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-primary-dark/60 to-primary-darker z-10"
        style={{ willChange: 'opacity' }}
      />

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        <h1
          ref={headlineRef}
          className="text-hero-mobile md:text-hero-desktop font-black mb-6 leading-none"
          style={{ willChange: 'transform, opacity' }}
        >
          <span className="block">ZERO</span>
          <span className="block text-gradient">LIMITS</span>
        </h1>
        <p
          ref={subheadlineRef}
          className="text-lg md:text-2xl font-sans font-light max-w-2xl mx-auto text-gray-300 tracking-wide"
          style={{ willChange: 'transform, opacity' }}
        >
          Where innovation transcends boundaries and possibilities become infinite
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
