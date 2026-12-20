'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { specialtyServices } from '@/data/specialties';
import { BeforeAfterSlider } from './services-interactive';

const previews: Record<string, string> = {
  'twilight-photography': 'parkhill-twilight.webp',
  'virtual-tours': 'parkhill-foyer.webp',
  'floor-plans': 'sample-floor-plan.svg',
  'drone-media': 'aerial.jpg',
  'virtual-staging': 'parkhill-lounge.webp',
};

export default function SpecialtyPreview() {
  const [hovered, setHovered] = useState('');
  const [focused, setFocused] = useState('');
  const active = hovered || focused;

  return (
    <div className="catalog-wrap">
      <div>
        <p className="edge-kicker">{specialtyServices.every(s => s.status === 'preparing') ? 'COMING SOON' : 'SPECIALTY SERVICES'}</p>
        <h2>Listing <em>extras.</em></h2>
        <div className="specialty-list" onMouseLeave={() => setHovered('')}>
          {specialtyServices.map(service => (
            <article key={service.id} id={service.id} onMouseEnter={() => setHovered(service.id)}
              tabIndex={service.status === 'preparing' && service.id !== 'virtual-staging' ? 0 : undefined}
              onFocus={() => setFocused(service.id)} onBlur={() => setFocused('')}>
              <span className="extra-thumb">
                <Image src={'/images/' + previews[service.id]} alt="" fill sizes="100px"/>
              </span>
              <div>
                <h3>{service.title}</h3>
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
      <div id="staging-demo">
        <h3>Virtual staging preview</h3>
        <BeforeAfterSlider/>
        {specialtyServices.filter(s => s.id !== 'virtual-staging').map(service => (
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
