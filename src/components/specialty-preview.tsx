'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { specialtyServices } from '@/data/specialties';
import { BeforeAfterSlider } from './services-interactive';

const previews: Record<string, string> = {
  'twilight-photography': 'parkhill-twilight.webp',
  'virtual-tours': 'parkhill-foyer.webp',
  'floor-plans': 'sample-floor-plan.svg',
  'drone-media': 'drone-estate.webp',
  'virtual-staging': 'parkhill-lounge.webp',
};

const twilight = 'twilight-photography';
const staging = 'virtual-staging';
const isComparison = (id: string) => id === twilight || id === staging;

export default function SpecialtyPreview() {
  const [active, setActive] = useState(staging);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function show(id: string) {
    clearTimeout(timer.current);
    setActive(id);
  }

  function hover(id: string) {
    clearTimeout(timer.current);
    // Allow a diagonal path from the twilight row to the handle across other rows.
    if (active === twilight && id !== twilight) {
      timer.current = setTimeout(() => setActive(id), 180);
    } else {
      setActive(id);
    }
  }

  function openComparison(id: string) {
    show(id);
    requestAnimationFrame(() => {
      panel.current?.querySelector('input')?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: 'nearest' });
    });
  }

  return (
    <div className="catalog-wrap" onPointerLeave={event => {
      if (event.pointerType === 'mouse') show(staging);
    }}>
      <div>
        <p className="edge-kicker">{specialtyServices.every(s => s.status === 'preparing') ? 'COMING SOON' : 'SPECIALTY SERVICES'}</p>
        <h2>Listing <em>extras.</em></h2>
        <div className="specialty-list" onPointerLeave={() => {
          clearTimeout(timer.current);
          if (!isComparison(active)) setActive(staging);
        }}>
          {specialtyServices.map(service => (
            <article key={service.id} id={service.id}
              onPointerEnter={event => { if (event.pointerType === 'mouse') hover(service.id); }}
              tabIndex={!isComparison(service.id) && service.status === 'preparing' ? 0 : undefined}
              onFocus={event => { if (event.target.matches(':focus-visible')) show(service.id); }}>
              <span className="extra-thumb">
                <Image src={'/images/' + previews[service.id]} alt="" fill sizes="100px"/>
              </span>
              <div>
                <h3>{isComparison(service.id) ? (
                  <button type="button" className="comparison-trigger" aria-controls="staging-demo"
                    onClick={() => openComparison(service.id)}>{service.title}</button>
                ) : service.title}</h3>
                <p>{service.benefit}</p>
              </div>
              {service.status === 'confirmed' && (
                <Link href={'/contact?interest=' + service.id}>
                  Get a quote<span className="sr-only"> for {service.title}</span>
                </Link>
              )}
            </article>
          ))}
        </div>
        <p className="catalog-note">Drone flights depend on local restrictions, weather and pilot availability.</p>
        <Link className="catalog-link" href="/contact?service=immersive-media">Ask about immersive media</Link>
      </div>
      <div id="staging-demo" ref={panel} data-twilight={active === twilight}
        onPointerEnter={() => clearTimeout(timer.current)}>
        <h3>{active === twilight ? 'Twilight Photography' : 'Virtual staging preview'}</h3>
        <BeforeAfterSlider key={active === twilight ? twilight : staging} variant={active === twilight ? 'twilight' : 'staging'}/>
        {specialtyServices.filter(s => !isComparison(s.id)).map(service => (
          <div key={service.id} className="extra-preview" aria-hidden="true" data-active={active === service.id}>
            <h3>{service.title}</h3>
            <div>
              <Image src={'/images/' + previews[service.id]} alt="" fill sizes="(max-width: 800px) 1px, 46vw"/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
