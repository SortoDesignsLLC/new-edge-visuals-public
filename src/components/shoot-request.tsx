'use client';

import Image from 'next/image';
import { Check, Copy, MapPin } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import ServicePicker from './service-picker';
import { corePackages, orderFor, rate, priceLabel, type Counts } from '@/data/packages';
import styles from './shoot-request.module.css';

const steps = ['Package', 'Contact'];
const titles = ['Choose a package', 'Your contact details'];
const consultation = {
  id: 'consultation', rates: undefined, name: 'Customize Your Own Package', image: 'parkhill-dining.webp',
  detail: 'Mix and match your services.',
  features: ['Choose the mix of photography, video, and extras that fits your listing.'],
};
const custom = { id:'custom', rates:undefined, name:'Custom shoot', image:'parkhill-twilight.webp', detail:'Choose individual services', features:['Tell us what you have in mind for your property or brand.'] };

type Props = { initialPackage: string; initialCounts: Counts; initialSize: string; interest: string };

export default function ShootRequest({ initialPackage, initialCounts, initialSize, interest }: Props) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(initialPackage);
  const [counts, setCounts] = useState(initialCounts);
  const [size, setSize] = useState(initialSize);
  const sqft = Number(size) || 0;
  const byPhone = selected === consultation.id;
  const order = orderFor(selected, byPhone ? {} : counts, sqft);
  const choices = order.pkg || byPhone ? [...corePackages, consultation] : [...corePackages, custom, consultation];
  const [preview, setPreview] = useState('');
  const [details, setDetails] = useState({
    name: '', email: '', phone: '',
  });
  const [result, setResult] = useState('');
  const [fallback, setFallback] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const workspace = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const chosen = byPhone ? consultation : order.pkg ?? custom;
  const extraLabel = order.pkg ? 'extra' : 'service';
  const countLabel = order.extras.length + ' ' + extraLabel + (order.extras.length === 1 ? '' : 's');
  const summary = byPhone ? consultation.name : order.pkg?.name ?? (order.extras.length ? 'Individual services' : custom.name);
  function choose(id:string, values:Counts) {
    setSelected(id);
    const included = corePackages.find(p => p.id === id)?.includes ?? [];
    setCounts(Object.fromEntries(Object.entries(values).filter(([key]) => !included.includes(key))));
    setPreview('');
    clearResult();
  }
  const picture = choices.find(item => item.id === preview) ?? chosen;

  function clearResult() {
    setResult('');
    setFallback('');
  }

  function field(key: keyof typeof details) {
    return {
      name: key,
      value: details[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
        setDetails(current => ({ ...current, [key]: event.target.value }));
        clearResult();
      },
    };
  }

  function go(next: number) {
    clearResult();
    setPreview('');
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      if (window.matchMedia('(max-width: 800px)').matches) {
        workspace.current?.scrollIntoView({block: 'start', behavior: 'instant'});
      } else {
        window.scrollTo({top: 0, behavior: 'instant'});
      }
    });
  }

  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (order.needsVideo) return;
    if (step === 0) {
      go(1);
      return;
    }
    if (byPhone) {
      const body = [
        'I’d like to discuss a custom shoot and pricing by phone.',
        size ? size + ' sq ft' : '', interest, details.name.trim(), details.email.trim(), details.phone.trim(),
      ].filter(Boolean).join('\r\n');
      window.location.assign('mailto:newedgevisuals@gmail.com?subject=Custom%20package%20inquiry&body=' + encodeURIComponent(body));
      return;
    }
    const text = [
      'New Edge Visuals • Shoot request',
      size ? size + ' sq ft' : '',
      ...order.lines.map(line => line.name + ' · ' + line.label),
      order.total === 'Quote' ? 'Custom quote requested' : 'Total · ' + order.total,
      interest, details.name.trim(), details.email.trim(), details.phone.trim(),
    ].filter(Boolean).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setResult('Request copied. Paste it into a message to New Edge Visuals. No date has been reserved.');
    } catch {
      setFallback(text);
      setResult('Select and copy your request below. No date has been reserved.');
    }
    requestAnimationFrame(() => status.current?.scrollIntoView({block: 'nearest', behavior: 'instant'}));
  }

  return (
    <main id="main-content" className={styles.layout}>
      <div className={styles.scene} data-custom={picture.id === 'custom'}>
        <Image key={picture.id} src={'/images/' + picture.image} alt="" fill sizes="(max-width: 800px) 1px, 43vw" />
        <div className={styles.caption}>
          <p><MapPin size={15} aria-hidden="true"/> Maryland · DC · Northern Virginia</p>
          <h1>Book a <em>shoot.</em></h1>
          <div className={styles.features}>
            <strong>{picture.id === 'custom' ? summary : picture.name}</strong>
            <span>{picture.id === 'custom' && order.extras.length ? order.extras.slice(0,3).map(item=>item.name).join(' · ') + (order.extras.length > 3 ? ' and more' : '') : picture.features.join(' · ')}</span>
          </div>
        </div>
        {picture.id === 'plus' && <small>Sample image</small>}
      </div>

      <div className={styles.workspace} ref={workspace}>
        <ol className={styles.progress} aria-label="Request progress">
          {steps.map((label, i) => (
            <li key={label} aria-current={i === step ? 'step' : undefined}>
              <button type="button" disabled={i >= step} onClick={() => go(i)}>
                <span>{i < step ? <Check size={16} aria-hidden="true"/> : i + 1}</span>{label}
              </button>
            </li>
          ))}
        </ol>
        <form onSubmit={advance}>
          <div key={step} className={styles.panel}>
            <div className={styles.title}>
              <h2 tabIndex={-1} ref={heading}>{titles[step]}</h2>
              {step === 0 && !byPhone && <ServicePicker selected={selected} counts={counts} sqft={sqft} onApply={choose}/>}
            </div>
            {interest && <p className={styles.interest}>Your inquiry · {interest}</p>}
            {step === 0 && <>
              <label className={styles.size}>Property size
                <span><input type="number" name="sqft" min="1" step="1" inputMode="numeric" placeholder="Optional" value={size}
                  onChange={e=>setSize(e.target.value)}/> sq ft</span>
              </label>
              <fieldset className={styles.choices} onMouseLeave={() => setPreview('')}>
                <legend className="sr-only">Shoot package</legend>
                {choices.map(item => (
                  <label key={item.id} onMouseEnter={() => setPreview(item.id)}>
                    <input type="radio" name="package" value={item.id} checked={item.id === selected}
                      onChange={() => choose(item.id,counts)}/>
                    <Image data-custom={item.id === 'custom'} src={'/images/' + item.image} width={80} height={80} alt=""/>
                    <span><strong>{item.id === 'custom' ? summary : item.name}</strong><small>{item.id === 'custom' && order.extras.length ? countLabel + ' selected' : item.detail}</small></span>
                    <b>{item.rates ? priceLabel(rate(item.rates,sqft),!sqft) : item.id === consultation.id ? 'By quote' : order.total}</b>
                    <i aria-hidden="true">{item.id === selected && <Check size={14} strokeWidth={3}/>}</i>
                  </label>
                ))}
              </fieldset>
              {order.needsVideo && <p className={styles.note} role="alert">The coming soon clip requires a video. Update your selection in All services.</p>}
              {order.total==='Confirm rate' && <p className={styles.note}>We’ll confirm the exact rate for this square footage before booking.</p>}
              {!byPhone && !order.needsVideo && order.total!=='Confirm rate' && !order.extras.length && <p className={styles.note}>Add extras or choose individual services in All services. Availability is subject to confirmation.</p>}
            </>}
            {order.extras.length > 0 && <details className={styles.extras}>
              <summary>
                <span>{order.pkg ? order.pkg.name + ' + ' : ''}{countLabel}</span>
                {step === 0 && <strong>{order.total}</strong>}
              </summary>
              {order.lines.map(line=><p key={line.name}><span>{line.name}</span><b>{line.label}</b></p>)}
            </details>}
            {step > 0 && <div className={styles.summary}>
              <Image data-custom={chosen.id === 'custom'} src={'/images/' + chosen.image} width={62} height={62} alt=""/>
              <div><strong>{summary}{!byPhone && ' · ' + order.total}</strong>
                <small>{size && !byPhone ? size+' sq ft' : chosen.detail}</small>
              </div>
              <button type="button" aria-label="Edit package" onClick={() => go(0)}>Edit</button>
            </div>}
            {step === 1 && <div className={styles.fields}>
              <label>Full name<input {...field('name')} autoComplete="name" required pattern=".*\S.*"/></label>
              <div className={styles.pair}>
                <label>Email<input {...field('email')} type="email" autoComplete="email" required/></label>
                <label>Phone <span>(optional)</span><input {...field('phone')} type="tel" autoComplete="tel"/></label>
              </div>
              <p className={styles.note}>{byPhone
                ? 'Review and send your request in your email app. No date is reserved yet.'
                : 'Copy your request to share with New Edge Visuals. This preview doesn’t send your details or reserve a date.'}</p>
            </div>}
          </div>
          <div className={styles.actions}>
            {step > 0 && <button type="button" onClick={() => go(0)}>Back</button>}
            <button type="submit" disabled={order.needsVideo}>{step === 0 ? 'Continue' : byPhone
              ? 'Continue to email' : <><Copy size={16} aria-hidden="true"/>Copy request</>}</button>
          </div>
          <p ref={status} className={styles.status} role="status">{result}</p>
          {fallback && <textarea aria-label="Your shoot request" readOnly value={fallback} rows={7} onFocus={e => e.target.select()}/>}
        </form>
      </div>
    </main>
  );
}
