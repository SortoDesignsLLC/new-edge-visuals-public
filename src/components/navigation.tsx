'use client';
import InstagramLink from './instagram-link';
import Brand from './brand';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
const links = [['Home','/'],['Services','/services'],['Packages','/packages'],['Our work','/portfolio'],['About','/about'],['Contact','/contact']];
export default function Navigation({overlay}: {overlay:boolean}) {
  const pathname = usePathname();
  const [open,setOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  useEffect(()=>{const update=()=>setScrolled(window.scrollY>50);update();window.addEventListener('scroll',update,{passive:true});return ()=>window.removeEventListener('scroll',update);},[]);
  return <><a className="edge-skip" href="#main-content">Skip to content</a><header className={'edge-header'+(overlay?' edge-header-overlay':'')+(scrolled?' edge-header-scrolled':'')}>
    <Brand/>
    <nav className="edge-desktop-nav" aria-label="Main navigation">{links.map(([label,href])=><Link key={href} href={href} aria-current={pathname===href?'page':undefined}>{label}</Link>)}</nav>
    <Link href="/book" className="edge-nav-book">Book a shoot</Link>
    <button className="edge-menu-toggle" type="button" aria-expanded={open} aria-controls="edge-mobile-nav" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}<span aria-hidden="true">{open?'×':'☰'}</span></button>
    {open&&<nav id="edge-mobile-nav" className="edge-mobile-nav" aria-label="Mobile navigation" onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);document.querySelector<HTMLButtonElement>('.edge-menu-toggle')?.focus();}}}>{links.map(([label,href])=><Link key={href} href={href} aria-current={pathname===href?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/book" onClick={()=>setOpen(false)}>Book a shoot</Link>
      <InstagramLink className="menu-instagram" onClick={()=>setOpen(false)}/>
    </nav>}
  </header></>;
}
