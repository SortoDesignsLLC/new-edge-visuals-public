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

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const id = useId();
  return <figure className="svc-comparison">
    <div className="svc-comparison-images" style={{ position: "relative", aspectRatio: "3 / 2", overflow: "hidden" }}>
      <Image src="/images/parkhill-lounge.webp" alt="Original furnished Parkhill lounge" fill sizes="(max-width: 700px) 100vw, 75vw" />
      <div className="svc-comparison-before" style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - position}% 0 0)` }}><Image src="/images/parkhill-lounge-empty.webp" alt="AI visualization of the same room without furniture" fill sizes="(max-width: 700px) 100vw, 75vw" /></div>
      <span className="svc-comparison-label svc-before-label">EMPTY</span><span className="svc-comparison-label svc-after-label">FURNISHED</span>
      <div className="svc-comparison-divider" style={{ left: `${position}%` }} aria-hidden="true"><span>↔</span></div>
      <input className="svc-comparison-drag" id={id} aria-label="Compare the empty room and furnished photo" aria-valuetext={`${position}% empty room, ${100 - position}% furnished room`} type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} />
    </div>
    <figcaption><label htmlFor={id}>Drag or use the arrow keys.</label><span>AI concept paired with the original furnished photo.</span></figcaption>
  </figure>;
}
