'use client';

import Image from 'next/image';
import { useLayoutEffect, useRef, useState } from 'react';

let played = false;

export default function HomeIntro() {
  const panel = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const [finished, setFinished] = useState(false);

  useLayoutEffect(() => {
    const intro = panel.current;
    const navigation = performance.getEntriesByType('navigation')[0];
    if (finished) return;
    if (!intro || (played && !started.current) || location.hash || window.scrollY > 0 ||
        (navigation && new URL(navigation.name).pathname !== '/') ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFinished(true);
      return;
    }

    started.current = played = true;
    const counter = intro.querySelector('span[data-count]')!;
    const hero = document.querySelector<HTMLImageElement>('.nev-cover img');
    let ready = !hero;
    hero?.decode().then(() => { ready = true; }, () => { ready = true; });
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      // Ease the visual estimate, reserving completion for the cover image.
      const t = Math.min(1, Math.max(0, elapsed / 1150));
      const value = Math.min(ready || elapsed >= 2600 ? 100 : 96,
        Math.floor(100 * t * t * (3 - 2 * t)));
      counter.textContent = String(value);
      intro.style.setProperty('--progress', String(value / 100));
      if (value === 100) intro.classList.add('revealing');
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const dismiss = () => setFinished(true);
    window.addEventListener('keydown', dismiss);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', dismiss);
    };
  }, [finished]);

  if (finished) return null;
  return (
    <div ref={panel} className="home-intro" aria-hidden="true"
      onPointerDown={() => setFinished(true)}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) setFinished(true);
      }}>
      <div className="intro-logo">
        <span className="nev-mark">
          <Image src="/images/nev-mark.png" width={320} height={190} alt="" unoptimized loading="eager"/>
        </span>
        <Image src="/images/nev-type.png" width={500} height={106} alt="" unoptimized loading="eager"/>
        <div className="intro-track"/>
      </div>
      <div className="intro-count"><span data-count="">0</span><small>%</small></div>
    </div>
  );
}
