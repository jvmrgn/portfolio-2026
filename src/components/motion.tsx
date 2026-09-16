'use client';
import { useEffect } from 'react';

export function PageMotion() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const cleanups: (() => void)[] = [];
    let observer: IntersectionObserver | undefined;
    function initialize() {
      observer?.disconnect(); cleanups.splice(0).forEach(cleanup => cleanup());
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => element.classList.remove('reveal-pending'));
      if (motion.matches) return;
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('reveal-pending');
        entry.target.classList.add('reveal-visible');
        observer?.unobserve(entry.target);
      }), { threshold: 0.08 });
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
        if (element.getBoundingClientRect().top > innerHeight) element.classList.add('reveal-pending');
        observer?.observe(element);
      });
      document.querySelectorAll<HTMLElement>('.project-visual').forEach(element => {
        const move = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          const box = element.getBoundingClientRect();
          element.style.setProperty('--tilt-x', `${-((event.clientY - box.top) / box.height - 0.5) * 5}deg`);
          element.style.setProperty('--tilt-y', `${((event.clientX - box.left) / box.width - 0.5) * 6}deg`);
        };
        const reset = () => { element.style.removeProperty('--tilt-x'); element.style.removeProperty('--tilt-y'); };
        element.addEventListener('pointermove', move); element.addEventListener('pointerleave', reset);
        cleanups.push(() => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', reset); reset(); });
      });
    }
    initialize(); motion.addEventListener('change', initialize);
    return () => { observer?.disconnect(); cleanups.forEach(cleanup => cleanup()); motion.removeEventListener('change', initialize); document.querySelectorAll('.reveal-pending').forEach(el => el.classList.remove('reveal-pending')); };
  }, []);
  return null;
}
