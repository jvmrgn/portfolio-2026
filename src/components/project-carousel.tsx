'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

const AUTOPLAY_DELAY = 3500;
function subscribeMotion(callback: () => void) {
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}
function subscribeVisibility(callback: () => void) {
  document.addEventListener('visibilitychange', callback);
  return () => document.removeEventListener('visibilitychange', callback);
}

export function ProjectCarousel({ names, children }: { names: string[]; children: ReactNode[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const region = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  const frame = useRef(0);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, () => matchMedia('(prefers-reduced-motion: reduce)').matches, () => true);
  const pageVisible = useSyncExternalStore(subscribeVisibility, () => !document.hidden, () => false);
  const count = names.length;
  const autoplay = count > 1 && !hovered && !focused && !touching && visible && pageVisible && !reducedMotion;

  useEffect(() => {
    const element = region.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.2), { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => {
      const element = viewport.current;
      if (element) element.scrollTo({ left: ((current.current + 1) % count) * element.clientWidth, behavior: 'smooth' });
    }, AUTOPLAY_DELAY);
    return () => window.clearTimeout(timer);
  }, [autoplay, active, count]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      element.scrollTo({ left: current.current * element.clientWidth, behavior: 'instant' });
    });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame.current); };
  }, []);

  function navigate(index: number) {
    const element = viewport.current;
    if (!element || index < 0 || index >= count) return;
    element.scrollTo({
      left: index * element.clientWidth,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  function updatePosition() {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const element = viewport.current;
      if (!element) return;
      const index = Math.max(0, Math.min(count - 1, Math.round(element.scrollLeft / element.clientWidth)));
      current.current = index;
      setActive(index);
    });
  }

  if (!count) return null;

  return <div ref={region} className="project-carousel" role="region" aria-roledescription="carrossel" aria-label="Projetos selecionados" data-reveal onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(true);
  }} onBlurCapture={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
  }} onPointerDown={event => { if (event.pointerType !== 'mouse') setTouching(true); }} onPointerUp={() => setTouching(false)} onPointerCancel={() => setTouching(false)}>
    <div className="carousel-toolbar">
      <div className="carousel-current"><span className="carousel-count">{String(active + 1).padStart(2, '0')}<span> / {String(count).padStart(2, '0')}</span></span><span className="carousel-hint">EXPLORE OS PROJETOS</span></div>
      <div className="carousel-navigation">
        <select aria-label="Escolher projeto" value={active} onChange={event => navigate(Number(event.target.value))}>
          {names.map((name, index) => <option key={name} value={index}>{name}</option>)}
        </select>
        <button type="button" aria-label="Projeto anterior" aria-controls="project-slides" disabled={active === 0} onClick={() => navigate(active - 1)}><span aria-hidden="true">←</span></button>
        <button type="button" aria-label="Próximo projeto" aria-controls="project-slides" disabled={active === count - 1} onClick={() => navigate(active + 1)}><span aria-hidden="true">→</span></button>
      </div>
    </div>
    <div className="carousel-viewport" id="project-slides" ref={viewport} onScroll={updatePosition} tabIndex={0} aria-label="Use as setas do teclado ou deslize para explorar os projetos" onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      const destination = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: count - 1 }[event.key];
      if (destination !== undefined) { event.preventDefault(); navigate(destination); }
    }}>
      {children.map((child, index) => <div key={names[index]} className="carousel-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} de ${count}: ${names[index]}`} inert={index !== active}>{child}</div>)}
    </div>
    <div className="carousel-footer"><span aria-live={autoplay ? 'off' : 'polite'} aria-atomic="true">{names[active]} <span className="carousel-position">· {active + 1} de {count}</span></span><span className="carousel-gesture">Deslize para explorar <span aria-hidden="true">↔</span></span><div className="carousel-progress" aria-hidden="true"><span style={{ width: `${100 / count}%`, transform: `translateX(${active * 100}%)` }}/></div></div>
  </div>;
}
