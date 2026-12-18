import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { reduced } from './env.js';

/* Scroll motion, with GSAP. Each section builds its own entrances inside
   useMotion(); useGSAP limits selector text to that section and reverts
   everything when the section goes. The intro and the hero signature are
   CSS sequences and stay out of this. */

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: 'power3.out', duration: .9 });

export { gsap, ScrollTrigger };

// once an entrance is over, the element goes back to what site.css says about it
const CLEAR = 'opacity,visibility,transform';

// Runs `build(section)` once for a section. Nothing runs when the visitor asked for less motion:
// the page is then simply there.
export function useMotion(ref, build) {
  useGSAP(() => {
    if (reduced) return;
    return build(ref.current);
  }, { scope: ref });
}

// Pieces come up into place one after another, the first time `trigger` scrolls into view.
export function rise(targets, trigger, { start = 'top 82%', ...vars } = {}) {
  return gsap.from(targets, {
    autoAlpha: 0, y: 40, stagger: .09, clearProps: CLEAR,
    scrollTrigger: { trigger, start, once: true },
    ...vars,
  });
}

// A figure counts up to what it says ("15.1K", "4,637", "20%"), keeping its decimals, commas and suffix.
// Returns a function that puts the written figure back.
export function countUp(el, trigger, delay = 0) {
  const final = el.textContent;
  const m = final.match(/^([\d.,]+)(.*)$/);
  if (!m) return () => {};
  const plain = m[1].replace(/,/g, '');
  const decimals = (plain.split('.')[1] || '').length;
  const grouped = m[1].includes(',');
  const show = v => {
    const s = v.toFixed(decimals);
    return (grouped ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : s) + m[2];
  };
  const box = { v: 0 };
  gsap.to(box, {
    v: parseFloat(plain), duration: 1.6, ease: 'power2.out', delay,
    scrollTrigger: { trigger, start: 'top 82%', once: true },
    onUpdate: () => { el.textContent = show(box.v); },
    onComplete: () => { el.textContent = final; },
  });
  return () => { el.textContent = final; };
}

// A slow drift against the scroll, for as long as `trigger` is on screen.
export function drift(target, trigger, from, to) {
  return gsap.fromTo(target, { y: from }, {
    y: to, ease: 'none',
    scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: .6 },
  });
}
