import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HighlightScene = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLHeadingElement>(null);
  const line2Ref = useRef<HTMLHeadingElement>(null);
  const line3Ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const background = backgroundRef.current;
    const overlay = overlayRef.current;
    const line1 = line1Ref.current;
    const line2 = line2Ref.current;
    const line3 = line3Ref.current;

    if (!section || !background || !overlay || !line1 || !line2 || !line3) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      tl.to(background, {
        y: -100,
        ease: 'none',
      }, 0);

      tl.to(overlay, {
        background: 'linear-gradient(135deg, rgba(77, 124, 254, 0.4), rgba(168, 85, 247, 0.4))',
        ease: 'none',
      }, 0);

      tl.from(line1, {
        y: 80,
        opacity: 0,
        ease: 'power2.out',
      }, 0.2)
      .from(line2, {
        y: 80,
        opacity: 0,
        ease: 'power2.out',
      }, 0.4)
      .from(line3, {
        y: 60,
        opacity: 0,
        ease: 'power2.out',
      }, 0.6);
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
        ref={backgroundRef}
        className="absolute inset-0 z-0"
        style={{ willChange: 'transform' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue via-accent-purple to-primary-dark" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent-cyan rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-magenta rounded-full blur-3xl" />
        </div>
      </div>
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 bg-gradient-to-b from-primary-dark/60 to-primary-darker/80"
        style={{ willChange: 'background' }}
      />
      <div className="relative z-20 max-w-6xl mx-auto px-6 text-center space-y-8">
        <h2
          ref={line1Ref}
          className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight"
          style={{ willChange: 'transform, opacity' }}
        >
          REDEFINING
        </h2>
        <h2
          ref={line2Ref}
          className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-gradient"
          style={{ willChange: 'transform, opacity' }}
        >
          THE IMPOSSIBLE
        </h2>
        <p
          ref={line3Ref}
          className="text-xl md:text-2xl font-sans font-light text-gray-200 max-w-3xl mx-auto"
          style={{ willChange: 'transform, opacity' }}
        >
          Every breakthrough begins with a bold vision. We transform audacious ideas 
          into tangible realities that shape the future.
        </p>
      </div>
    </section>
  );
};

export default HighlightScene;
