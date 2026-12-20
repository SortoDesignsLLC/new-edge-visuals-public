import Link from 'next/link';
import Image from 'next/image';
import { pageMetadata } from '../share-metadata';
import {Header,Footer} from '@/components/site';
import {corePackages,bundles,packageFaqs,money,sizes} from '@/data/packages';
import AddOnSelector from '@/components/package-addons';
import './packages.css';
export const metadata = pageMetadata('/packages', {
  title: 'Real Estate Media Packages & Bundles | DMV',
  description: 'Compare photography and video packages from New Edge Visuals, plus custom bundles and add-ons for properties in Maryland, Washington, DC and Northern Virginia.',
});
export default function PackagesPage(){return <><Header/><main className="pkg-page" id="main-content"><section className="container pkg-hero"><div><p className="eyebrow">PACKAGES & BUNDLES / NEW EDGE VISUALS</p><h1>Simple packages.<br/><span>Exceptional <em>visuals.</em></span></h1></div><div><p>Professional real estate photography, cinematic video, and marketing media tailored to your listing.</p><Link href="/book" className="button">Book a Shoot</Link></div></section><section className="container pkg-core" aria-label="Compare core packages">
  <div className="pkg-at-glance">
    {corePackages.map(p => (
      <a href={'#'+p.id} key={p.id}>
        <span>{p.name}</span>
        <strong><small>From</small> {money(p.rates[0][1]!)}</strong>
        <p>{p.detail}</p>
      </a>
    ))}
  </div>
<p className="pkg-note">Rates vary by square footage. We confirm availability before booking.</p><div className="pkg-cards">{corePackages.map((p,i)=><article id={p.id} className={'pkg-card '+(i===1?'pkg-featured':'')} key={p.id}><div className="pkg-card-photo"><Image src={'/images/'+p.image} fill sizes="(max-width:700px) 100vw, 33vw" alt={`Sample property imagery for ${p.name}`}/>{i===1&&<span className="pkg-badge">FEATURED PACKAGE</span>}<span className="sample-label">{p.id==='plus'?'Sample imagery':'Parkhill Drive'}</span></div><div className="pkg-card-body"><div className="pkg-card-title"><h2>{p.name}</h2></div>
<dl className="pkg-rates">{p.rates.filter(([,price])=>price!==null).map(([,price],idx)=>(
  <div key={idx}><dt>{sizes[idx]} sq ft</dt><dd>{money(price!)}</dd></div>
))}</dl><ul>{p.features.map(f=><li key={f}><span aria-hidden="true">✓</span>{f}</li>)}</ul><Link className="button" href={'/book?package='+p.id} aria-label={'Book This Package: '+p.name}>Book This Package</Link></div></article>)}</div><p className="pkg-note">For exactly 2,500 sq ft, please request a rate confirmation. Drone coverage and specialty services depend on availability and clearance.</p></section><section className="pkg-bundles"><div className="container"><div className="pkg-section-title"><div><p className="eyebrow">A DIFFERENT MIX?</p><h2>Make it your own.</h2></div><p>Custom bundles, shaped around your property.<br/>Scope and pricing by quote.</p></div>
  <div className="pkg-bundle-grid">
    {bundles.map(bundle => (
      <article key={bundle.id}>
        <div className="pkg-bundle-photo">
          <Image src={'/images/' + bundle.image} alt="" fill sizes={bundle.crop ? '240px' : '120px'}
            style={bundle.crop ? {transform: 'scale(2.02)', transformOrigin: bundle.crop} : undefined} />
        </div>
        <div>
          <h3>{bundle.name}</h3>
          <p>{bundle.description}</p>
        </div>
      </article>
    ))}
    <Link className="button" href="/book?package=consultation">Book Now</Link>
  </div>
  <p className="pkg-note">Drone services are subject to operational and regulatory readiness, location and conditions.</p>
</div></section><section id="create-your-own-package" className="container pkg-addons"><div className="pkg-section-title"><div><p className="eyebrow">THE FINISHING TOUCHES</p><h2>A little more perspective.</h2></div><p>Pick individual services or add them to a package.<br/>Choose quantities and enter square footage when booking.</p></div><AddOnSelector/></section><section className="container pkg-faq"><div><p className="eyebrow">GOOD TO KNOW</p><h2>Simple answers.</h2><p>Need help finding the right fit?</p><Link href="/contact" className="text-link">Let’s talk</Link></div><div>{packageFaqs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section><section className="pkg-final"><Image src="/images/hero.jpg" fill sizes="100vw" alt="Sample luxury home illuminated at dusk"/><div className="container"><p className="eyebrow">YOUR NEXT LISTING STARTS HERE</p><h2>READY FOR YOUR<br/>NEXT GREAT FIRST IMPRESSION?</h2><Link href="/book" className="button">Book a Shoot</Link></div><span className="sample-label">Sample imagery</span></section></main><Footer/></>}

