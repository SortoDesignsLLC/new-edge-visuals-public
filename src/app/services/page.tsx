import { pageMetadata } from '../share-metadata';
import Image from 'next/image';
import Link from 'next/link';
import { Header, Footer } from '@/components/site';
import SpecialtyPreview from '@/components/specialty-preview';
import { ServiceSelector } from '@/components/services-interactive';
import './services.css';

export const metadata = pageMetadata('/services', {
  title: 'DMV Real Estate Photography, Video & Architectural Media',
  description: 'Listing photography, property films, architectural photography and brand content in Maryland, Washington, DC and Northern Virginia.',
});

const steps = [
  ['Plan the shoot', 'Choose your services. We’ll confirm availability, pricing and timing.'],
  ['Shoot on site', 'We photograph or film your space and the details you want to highlight.'],
  ['Receive your media', 'Get edited files for your listing, website or social channels.'],
];

export default function Services() {
  return (
    <>
      <Header overlay/>
      <main className="catalog" id="main-content">
        <section className="catalog-hero">
          <Image src="/images/parkhill-dining.webp" alt="Parkhill dining room with pendant lights and an open staircase" fill sizes="100vw" preload/>
          <div className="catalog-wrap">
            <p className="edge-kicker">OUR SERVICES</p>
            <h1>Real estate <em>media.</em></h1>
            <p>Listing photos, property films and brand content across the DMV.</p>
            <div className="catalog-actions">
              <Link className="catalog-button" href="/book">Book a shoot</Link>
              <Link className="catalog-link" href="/packages">Compare packages</Link>
            </div>
          </div>
        </section>

        <ServiceSelector/>

        <section className="catalog-specialties" id="immersive-media">
          <SpecialtyPreview/>
        </section>

        <section className="catalog-wrap catalog-process">
          <p className="edge-kicker">HOW IT WORKS</p>
          <h2>From shoot to <em>delivery.</em></h2>
          <ol>
            {steps.map(([title, copy], index) => (
              <li key={title}>
                <h3><span aria-hidden="true">0{index + 1}</span>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
          <div className="catalog-actions">
            <Link className="catalog-button" href="/book">Book a shoot</Link>
            <Link className="catalog-link" href="/contact">Request a custom quote</Link>
          </div>
        </section>
      </main>
      <Footer/>
    </>
  );
}
