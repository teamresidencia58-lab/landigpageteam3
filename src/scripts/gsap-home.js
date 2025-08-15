import gsap from 'gsap';

export function mountHome() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;
  gsap.from('h1, h2', { y: 20, opacity: 0, duration: .8, stagger: .08, ease: 'power2.out' });
}
