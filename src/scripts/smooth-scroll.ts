import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({
    lerp: 0.12,
    smoothWheel: true,
    syncTouch: false,
    wheelMultiplier: 1,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  ScrollTrigger.batch(
    '.featured-project, .work-index-card',
    {
      start: 'top 95%',
      once: true,
      onEnter: (cards) => {
        gsap.fromTo(cards,
          { y: 20, opacity: 0.85 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity'
          }
        );
      }
    }
  );
}
