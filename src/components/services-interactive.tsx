"use client";

import { useId, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ClientFilm from './client-film';
import { featuredServices } from '@/data/services';

function subscribeToHash(update: () => void) {
  window.addEventListener('hashchange', update);
  return () => window.removeEventListener('hashchange', update);
}

export function ServiceSelector() {
  // Native fragment links keep shared URLs and browser history in sync.
  const hash = useSyncExternalStore(subscribeToHash, () => location.hash.slice(1), () => '');
  const service = featuredServices.find(item => item.id === hash) ?? featuredServices[0];

  return (
    <section className="catalog-wrap catalog-picker" id="service-selector" aria-label="Choose a service">
      <nav aria-label="Project goals" className="catalog-options">
        {featuredServices.map((item, index) => (
          <a key={item.id} id={item.id} href={'#' + item.id}
             aria-current={service === item ? 'location' : undefined}>
            <span aria-hidden="true">0{index + 1}</span>{item.option}
          </a>
        ))}
      </nav>
      <div className="catalog-feature">
        <div className="catalog-photo" data-service={service.id}>
          {service.id === 'videography' ? <ClientFilm/> : (
            <Image key={service.id} src={service.image} alt={service.alt} fill
              sizes="(max-width: 800px) 92vw, (max-width: 1500px) 50vw, 760px"/>
          )}
        </div>
        <div aria-live="polite" aria-atomic="true" className="catalog-copy">
          <h2>{service.title}</h2>
          <p>{service.description}</p>
          <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
          <Link className="catalog-button" href={service.href}>{service.cta}</Link>
        </div>
      </div>
    </section>
  );
}

const comparisons = {
  staging: {
    left: ['parkhill-lounge-empty.webp', 'AI visualization of the same room without furniture', 'Empty'],
    right: ['parkhill-lounge.webp', 'Original furnished Parkhill lounge', 'Furnished'],
    label: 'Compare the empty room and furnished photo',
    caption: 'AI concept paired with the original furnished photo.',
  },
  twilight: {
    left: ['parkhill-twilight.webp', 'Parkhill home at twilight with warmly lit windows', 'Twilight'],
    right: ['parkhill-daytime.webp', 'The same home in daylight under a blue sky', 'Daytime'],
    label: 'Compare daytime and twilight photography',
    caption: 'Left for daytime, right for twilight.',
  },
};

export function BeforeAfterSlider({ variant = 'staging' }: { variant?: keyof typeof comparisons }) {
  const [position, setPosition] = useState(50);
  const id = useId();
  const { left, right, label, caption } = comparisons[variant];
  const sizes = '(max-width: 800px) 90vw, 46vw';
  return <figure className="svc-comparison">
    <div className="svc-comparison-images" style={{ position: "relative", aspectRatio: "3 / 2", overflow: "hidden" }}>
      <Image src={'/images/' + right[0]} alt={right[1]} fill sizes={sizes} />
      <div className="svc-comparison-before" style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={'/images/' + left[0]} alt={left[1]} fill sizes={sizes} />
      </div>
      {position >= 25 && <span className="svc-comparison-label svc-before-label">{left[2].toUpperCase()}</span>}
      {position <= 75 && <span className="svc-comparison-label svc-after-label">{right[2].toUpperCase()}</span>}
      <div className="svc-comparison-divider" style={{ left: `${position}%` }} aria-hidden="true"><span>↔</span></div>
      <input className="svc-comparison-drag" id={id} aria-label={label}
        aria-valuetext={`${position}% ${left[2]}, ${100 - position}% ${right[2]}`}
        type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} />
    </div>
    <figcaption><label htmlFor={id}>Drag or use the arrow keys.</label><span>{caption}</span></figcaption>
  </figure>;
}
