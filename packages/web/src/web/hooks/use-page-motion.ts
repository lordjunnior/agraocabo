import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePageMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const page = root.current;
      if (!page) return;
      const hero = page.querySelector('.hero-stage');
      if (hero && window.scrollY < 140 && !window.location.hash) {
        const entrance = gsap.timeline({ defaults: { duration: .62, ease: 'power3.out' } });
        entrance.fromTo('.hero-photo', { scale: 1.035 }, { scale: 1, duration: 1.25, ease: 'power2.out', clearProps: 'transform' }, 0)
          .fromTo('.hero-panel', { y: 10, opacity: .84 }, { y: 0, opacity: 1, clearProps: 'opacity,transform' }, .06)
          .fromTo('.hero-panel > *', { y: 11 }, { y: 0, stagger: .065, clearProps: 'transform' }, .13);
      }
      page.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight * .90) return;
        gsap.fromTo(element, { y: 9, opacity: .86 }, {
          y: 0, opacity: 1, duration: .6, ease: 'power2.out', clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true, fastScrollEnd: true },
        });
      });
    }, root);
    return () => mm.revert();
  }, [root]);
}

export function useScrollProgress(bar: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const element = bar.current;
    if (!element) return;
    const context = gsap.context(() => {
      gsap.fromTo(element, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
    });
    const flow = document.querySelector('main');
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    if (flow) observer.observe(flow);
    return () => { observer.disconnect(); context.revert(); };
  }, [bar]);
}
