import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Feature {
  title: string;
  description: string;
  tag: string;
}

const features: Feature[] = [
  {
    tag: '01',
    title: 'Infinite Creativity',
    description: 'Harness the power of unbounded imagination to create experiences that transcend traditional design paradigms.',
  },
  {
    tag: '02',
    title: 'Seamless Integration',
    description: 'Technology that adapts and flows naturally, creating harmonious digital ecosystems without friction.',
  },
  {
    tag: '03',
    title: 'Immersive Experiences',
    description: 'Craft multi-dimensional narratives that engage users on emotional, visual, and interactive levels.',
  },
  {
    tag: '04',
    title: 'Future-Forward Vision',
    description: 'Anticipate tomorrow\'s needs today with forward-thinking solutions that evolve with your ambitions.',
  },
];

const FeaturesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;

    if (!section || !title) return;

    const ctx = gsap.context(() => {
      gsap.from(title, {
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top 40%',
          scrub: 1,
        },
        y: 40,
        opacity: 0,
      });

      featureRefs.current.forEach((feature) => {
        if (feature) {
          gsap.from(feature, {
            scrollTrigger: {
              trigger: feature,
              start: 'top 85%',
              end: 'top 60%',
              scrub: 1,
            },
            y: 80,
            opacity: 0,
            ease: 'power2.out',
          });
        }
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-40 bg-primary-dark"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleRef} className="mb-20 max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-accent-magenta font-medium mb-4">
            Core Pillars
          </p>
          <h2 className="text-h3-desktop md:text-h2-desktop font-bold leading-tight">
            What Defines <span className="text-gradient">Zero Limits</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => {
                featureRefs.current[index] = el;
              }}
              className="group relative p-8 md:p-10 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl hover:border-accent-cyan/50 transition-all duration-500"
            >
              <div className="text-6xl font-black text-white/5 group-hover:text-accent-cyan/10 transition-colors duration-500 mb-4">
                {feature.tag}
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-bold group-hover:text-accent-cyan transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 font-sans leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/0 to-accent-magenta/0 group-hover:from-accent-cyan/5 group-hover:to-accent-magenta/5 rounded-2xl transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
