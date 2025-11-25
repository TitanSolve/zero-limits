import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollSceneConfig {
  start?: string;
  end?: string;
  scrub?: boolean | number;
  pin?: boolean;
  markers?: boolean;
  onUpdate?: (progress: number) => void;
}

export const useScrollScene = (
  config: ScrollSceneConfig = {}
) => {
  const triggerRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!triggerRef.current) return;

    const ctx = gsap.context(() => {
      timelineRef.current = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: config.start || 'top top',
          end: config.end || 'bottom top',
          scrub: config.scrub !== undefined ? config.scrub : true,
          pin: config.pin || false,
          markers: config.markers || false,
          onUpdate: (self) => {
            if (config.onUpdate) {
              config.onUpdate(self.progress);
            }
          },
        },
      });
    });

    return () => {
      ctx.revert();
    };
  }, [config.start, config.end, config.scrub, config.pin, config.markers]);

  return { triggerRef, timeline: timelineRef.current };
};

export default useScrollScene;
