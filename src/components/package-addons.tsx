'use client';

import { useState } from 'react';
import Link from 'next/link';
import { services, serviceLabel } from '@/data/packages';

export default function AddOnSelector(){
  const [selected,setSelected] = useState<string[]>([]);
  const needsVideo = selected.includes('clip') && !services.some(s => s.video && selected.includes(s.id));
  return <div className="pkg-addon-selector">
    {Array.from(new Set(services.map(s=>s.category))).map(category=>
      <fieldset key={category}>
        <legend><h3>{category}</h3></legend>
        <div className="pkg-addon-grid">
          {services.filter(s=>s.category===category).map(item=>
            <label key={item.id}>
              <input type="checkbox" checked={selected.includes(item.id)} onChange={()=>setSelected(previous=>
                previous.includes(item.id) ? previous.filter(x=>x!==item.id) : [...previous,item.id])}/>
              <span>{item.name}<small>{serviceLabel(item,0)}{item.unit && ' / '+item.unit}</small>
                {['clip','declutter','staging'].includes(item.id) && <small>{item.detail}</small>}
              </span>
            </label>
          )}
        </div>
      </fieldset>
    )}
    <div className="pkg-addon-result">
      <p aria-live="polite">{needsVideo ? 'The coming soon clip requires a video.' : selected.length ? selected.length+' selected' : 'Choose services to build your own order.'}</p>
      <Link className="button" href={selected.length ? '/book?items='+selected.join(',') : '/book'}>
        {selected.length ? 'Continue with services' : 'Choose a package'}
      </Link>
    </div>
  </div>;
}
