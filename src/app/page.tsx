import Equipment from '@/components/equipment';
import Link from 'next/link';
import Image from 'next/image';
import { Header, Footer } from '@/components/site';
import ClientFilm from '@/components/client-film';
import './home.css';
import HomeIntro from './home-intro';
const offerings = [
  { title: 'Listing photography', copy: 'Interiors, exteriors and details.', id: 'photography', short: 'Photos' },
  { title: 'Property films', copy: 'Walkthroughs and listing reels.', id: 'videography', short: 'Films' },
  { title: 'Aerial views', copy: 'Drone photos and video.', id: 'drone-media', short: 'Aerial' },
  { title: 'Brand & social', copy: 'Agent intros and business profiles.', id: 'brand-content', short: 'Branding' },
];

function StepIcon({kind}: {kind: string}) {
  const metal = 'url(#gold-' + kind + ')';
  const graphite = 'url(#black-' + kind + ')';
  return <svg viewBox="0 0 84 74" fill="none" strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id={'gold-'+kind} x2="90%" y2="75%">
        <stop stopColor="#a36e29"/><stop offset=".34" stopColor="#fff0bd"/><stop offset=".68" stopColor="#cc994c"/><stop offset="1" stopColor="#ffe7aa"/>
      </linearGradient>
      <linearGradient id={'black-'+kind} x2="55%" y2="100%">
        <stop stopColor="#58554d"/><stop offset=".55" stopColor="#242321"/><stop offset="1" stopColor="#0b0b0a"/>
      </linearGradient>
    </defs>
    {kind==='calendar' ? <g transform="rotate(-7 42 37)">
      <rect x="12" y="13" width="58" height="53" rx="8" fill={graphite} stroke={metal} strokeWidth="2"/>
      <path d="M13 29h56M26 8v11M55 8v11" stroke={metal} strokeWidth="4"/>
      {[23,34,45,56].map(x=><path key={x} d={'M'+x+' 39h1m-1 10h1'} stroke={metal} strokeWidth="5"/>)}
      <circle cx="62" cy="56" r="15" fill={metal} stroke="#34291b"/>
      <path d="m55 56 5 5 9-11" stroke="#201d17" strokeWidth="3"/>
    </g> : kind==='camera' ? <g>
      <path d="M12 23v-6h13v6" fill={metal}/>
      <path d="M12 22h14l6-10h23l7 10h10q7 0 7 7v27q0 7-7 7H12q-7 0-7-7V29q0-7 7-7Z" fill={metal}/>
      <rect x="7" y="32" width="70" height="29" rx="4" fill={graphite}/>
      <path d="M38 18h11" stroke="#443629" strokeWidth="3"/>
      <circle cx="44" cy="44" r="23" fill={graphite} stroke={metal} strokeWidth="2"/>
      <circle cx="44" cy="44" r="17" stroke={metal} strokeWidth="3"/>
      <circle cx="44" cy="44" r="12" fill="#090909" stroke="#686256"/>
      <path d="M36 43q1-6 7-7" stroke="#fff2d0" strokeWidth="3"/>
      <circle cx="49" cy="49" r="2" fill="#c49652"/>
    </g> : <g>
      <rect x="5" y="19" width="56" height="46" rx="5" transform="rotate(-13 33 42)" fill={graphite} stroke={metal} strokeWidth="2"/>
      <g transform="rotate(7 46 35)">
        <rect x="17" y="10" width="59" height="49" rx="5" fill={metal}/>
        <rect x="21" y="14" width="51" height="36" rx="2" fill={graphite}/>
        <path d="m22 48 14-16 9 9 10-14 16 21Z" fill={metal}/>
        <circle cx="32" cy="24" r="5" fill={metal}/>
      </g>
      <path d="M69 0q1 11 12 12-11 1-12 12-1-11-12-12Q68 11 69 0Z" fill={metal} stroke="#70572d"/>
    </g>}
  </svg>;
}
const steps = [
  { icon: "calendar", title: 'Plan your shoot', copy: 'Tell us about the property or your brand. We’ll help you pick the right mix of photos and video.' },
  { icon: "camera", title: 'We get the shot', copy: 'From the light in the kitchen to your first take on camera, we handle the angles and guide you on set.' },
  { icon: "gallery", title: 'Go live', copy: 'Get polished photos and edited clips ready for your listing, website or social feed.' },
];
const questions = [
  ['Who do you photograph?', 'We work with agents, builders and local businesses, from a first listing to a full brand shoot.'],
  ['Can I combine photos and video?', 'Yes. Pair listing photos with a walkthrough or add vertical clips for social media. We’ll confirm the details with you before booking.'],
  ['When will I get my files?', 'We agree on a delivery date before your shoot, based on the number of photos and the editing involved.'],
  ['Where do you shoot?', 'We cover Maryland, Washington, DC and Northern Virginia. Share your address so we can confirm travel and scheduling.'],
];

export default function Home(){return <div className="nev">
 <HomeIntro/>
 <Header overlay/>
 <main id="main-content">
  <section className="nev-cover">
    <Image src="/images/great-room.png" alt="AI-generated sample of a sunlit living room with a limestone fireplace" fill preload sizes="100vw"/>
    <div className="nev-copy">
      <p className="edge-kicker">DMV REAL ESTATE & BRAND MEDIA</p>
      <h1>Spaces and stories,<br/><em>in focus.</em></h1>
      <div className="edge-actions">
        <Link href="/book" className="edge-button edge-white">Book a shoot</Link>
        <Link href="/portfolio" className="edge-button edge-glass">View our work</Link>
      </div>
    </div>
    <div className="nev-credit"><a href="#perspective">SCROLL ↓</a>Sample image</div>
  </section>
  <nav className="nev-rail" aria-label="Featured services">
    {offerings.map(({title,id,short},i)=>(
      <Link href={'/services#'+id} key={id}>
        <Equipment index={i}/>
        <span className="rail-full">{title}</span><span className="rail-short">{short}</span>
      </Link>
    ))}
  </nav>
  <section id="perspective" className="nev-gallery edge-wrap">
    <div className="edge-section-heading">
      <div><p className="edge-kicker">THROUGH OUR LENS</p><h2>Selected <em>work.</em></h2></div>
      <Link href="/portfolio" className="edge-text-link">Explore the portfolio</Link>
    </div>
    <ClientFilm/>
  </section>
  <section className="nev-about" aria-labelledby="process-title">
    <div className="edge-wrap">
      <div className="edge-section-heading">
        <div>
          <p className="edge-kicker">HOW IT WORKS</p>
          <h2 id="process-title">From booked to <em>published.</em></h2>
        </div>
        <Link href="/book" className="edge-button">Book a shoot</Link>
      </div>
      <ol className="shoot-steps">
        {steps.map(({icon, title, copy}, index) => (
          <li key={title}>
            <div className="step-art" aria-hidden="true">
              <StepIcon kind={icon}/>
              <span>0{index + 1}</span>
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
      <details className="shoot-faq">
        <summary>Questions before you book? <span aria-hidden="true">+</span></summary>
        <div className="nev-questions">
          {questions.map(([question, answer], i) => (
            <details key={question} name="home-questions">
              <summary><small aria-hidden="true">0{i+1}</small>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </details>
    </div>
  </section>
 <section className="nev-services" id="services"><div className="edge-wrap">
   <div className="edge-section-heading"><div><p className="edge-kicker">OUR SERVICES</p><h2>Real estate <em>& branding.</em></h2></div><Link className="edge-text-link" href="/services">All services</Link></div>
   <div className="service-strip">
     {offerings.map(({id, title, copy}) => (
       <Link key={id} href={'/services#' + id}>
         <div className={'service-photo service-photo-' + id}>
           {id === 'photography' ?
             <Image src="/images/parkhill-lounge.webp" alt="Sunlit sitting room at Parkhill Drive" fill sizes="(max-width: 840px) 82vw, 43vw"/> :
             <div className="service-sample">
               <Image src="/images/service-concepts.png" alt="" fill sizes="1536px"/>
             </div>}
           {id === 'drone-media' && <span>Coming soon</span>}
         </div>
         <h3>{title}</h3>
         <p>{copy}</p>
       </Link>
     ))}
   </div>
   <div className="nev-links"><Link href="/packages" className="edge-button">Compare packages</Link><nav aria-label="More services"><Link href="/services#twilight-photography">Twilight</Link><Link href="/services#floor-plans">Floor plans</Link><Link href="/services#virtual-tours">3D tours</Link><Link href="/services#virtual-staging">Virtual staging</Link></nav></div>
 </div></section>
 </main><Footer/></div>;}








