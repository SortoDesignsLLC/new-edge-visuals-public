'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Check, LayoutGrid, Search, X, Minus, Plus } from 'lucide-react';
import { corePackages, orderFor, serviceLabel, services, type Counts } from '@/data/packages';
import ServiceExample from './service-example';
import styles from './service-picker.module.css';

type Props = {
  selected: string; counts: Counts; sqft: number;
  onApply: (id: string, counts: Counts) => void;
};

export default function ServicePicker({selected, counts, sqft, onApply}: Props) {
  const modal = useRef<HTMLDialogElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLElement | null>(null);
  const [query,setQuery] = useState('');
  const [packageId,setPackageId] = useState(selected);
  const [draft,setDraft] = useState<Counts>({});
  useLayoutEffect(() => {
    // Only follow a new selection, never a search, reopen or quantity change.
    const row = reveal.current;
    if (!row) return;
    reveal.current = null;
    row.scrollIntoView({
      block: 'nearest',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }, [draft]);
  const order = orderFor(packageId,draft,sqft);
  const base = corePackages.find(p => p.id === selected);
  const matches = services.filter(s => query.toLowerCase().trim().split(/\s+/).every(word =>
    (s.name+' '+s.detail+' '+s.category).toLowerCase().includes(word)));
  function open() {
    setQuery('');
    setPackageId(selected);
    setDraft(counts);
    modal.current?.showModal();
    results.current?.scrollTo(0,0);
  }
  function setCount(id:string, qty:number) {setDraft(current => ({...current,[id]:qty}));}
  function apply() {
    onApply(packageId,draft);
    modal.current?.close();
  }
  return <>
    <button className={styles.browse} type="button" aria-haspopup="dialog" onClick={open}>
      <LayoutGrid size={16} aria-hidden="true"/>All services
    </button>
    <dialog className={styles.dialog} ref={modal} aria-labelledby="picker-title"
      onClick={e=>{if(e.target===modal.current) modal.current.close();}}>
      <div className={styles.sheet}>
        <div className={styles.top}>
          <div><h3 id="picker-title">All services</h3>
            <button type="button" aria-label="Close services" onClick={()=>modal.current?.close()}><X size={21}/></button>
          </div>
          <label><Search size={18} aria-hidden="true"/>
            <input type="search" aria-label="Search services" placeholder={`Search all ${services.length} services`} value={query}
              onKeyDown={e=>{if(e.key==='Enter') e.preventDefault();}}
              onChange={e=>{setQuery(e.target.value);results.current?.scrollTo(0,0);}}/>
          </label>
          {base && <div className={styles.mode}>
            <button type="button" aria-pressed={!!order.pkg} onClick={()=>setPackageId(base.id)}>Add to {base.name}</button>
            <button type="button" aria-pressed={!order.pkg} onClick={()=>setPackageId('custom')}>Services only</button>
          </div>}
        </div>
        <div className={styles.results} ref={results}>
          {Array.from(new Set(matches.map(s=>s.category))).map(category=><section key={category}>
            <h4>{category}</h4>
            {matches.filter(s=>s.category===category).map(s=>{
              const included = !!order.pkg?.includes.includes(s.id);
              const count = included ? 0 : draft[s.id] || 0;
              return <div key={s.id} className={styles.row} data-selected={count > 0}>
                <button type="button" disabled={included} aria-pressed={included || !!count}
                  onClick={event=>{
                    if (!count) reveal.current = event.currentTarget.parentElement;
                    setCount(s.id,count ? 0 : 1);
                  }}>
                  <i aria-hidden="true">{(included || count>0) && <Check size={14}/>}</i>
                  <span><strong>{s.name}</strong><small>{s.detail}</small></span>
                  <b>{included ? 'Included' : serviceLabel(s,sqft,count||1) + (s.unit && !count ? '/'+s.unit : '')}</b>
                </button>
                {count > 0 && <ServiceExample id={s.id}/>}
                {s.unit && count>0 && <div className={styles.quantity}>
                  <button type="button" aria-label={'Decrease '+s.name} onClick={()=>setCount(s.id,count-1)}><Minus size={14}/></button>
                  {count} {s.unit}{count>1?'s':''}
                  <button type="button" aria-label={'Increase '+s.name} disabled={s.id==='declutter' && count===3} onClick={()=>setCount(s.id,count+1)}><Plus size={14}/></button>
                </div>}
              </div>;
            })}
          </section>)}
          {!matches.length && <p role="status">No matching services. <button type="button" onClick={()=>setQuery('')}>Clear search</button></p>}
        </div>
        <div className={styles.bottom}>
          {order.needsVideo && <p role="alert">Add a video or remove the coming soon clip.</p>}
          <div><span aria-live="polite">{order.pkg?.name || 'Services only'} · {order.extras.length} selected<strong>{order.total}</strong></span>
            <button type="button" disabled={order.needsVideo} onClick={apply}>Apply selection</button>
          </div>
        </div>
      </div>
    </dialog>
  </>;
}
