import Image from 'next/image';
import ClientFilm from '@/components/client-film';
import Link from 'next/link';

import { pageMetadata } from '../share-metadata';
import { notFound } from 'next/navigation';
import { Header, Footer } from '@/components/site';
import { addOns, bundles, corePackages, services } from '@/data/packages';
import { specialtyServices } from '@/data/specialties';
import { serviceCategories } from '@/data/services';
import ShootRequest from '@/components/shoot-request';
import Contact from '@/components/contact';
import PhotoShowcase from '@/components/photo-showcase';
const pages: Record<string,{title:string;description:string}> = {
  portfolio:{title:'A different perspective.',description:'Watch our client film from Parkhill Drive, then explore our recent projects.'},
  about:{title:'Two perspectives. One vision.',description:'Real estate experience meets a creative eye. We’re New Edge Visuals, a sibling-owned media business serving Maryland, Washington, DC, and Northern Virginia.'},
  contact:{title:'Contact New Edge Visuals',description:'Email New Edge Visuals about photography, video, or a custom quote.'},
  book:{title:'Let’s plan your next shoot.',description:'Find the right starting point for your property. Explore our packages, then shape the details around your project.'},
};
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}));}
export async function generateMetadata({ params }: { params: Promise<{slug: string}> }) {
  const { slug } = await params;
  if (!Object.hasOwn(pages, slug)) notFound();
  return pageMetadata('/' + slug, pages[slug]);
}
type Query = Record<string, string | string[] | undefined>;
const first = (value: Query[string]) => Array.isArray(value) ? value[0] : value;

function requestProps(query: Query) {
  const requested = first(query.package)?.toLowerCase() ?? '';
  const aliases: Record<string,string> = {essential:'base', signature:'pro', premier:'plus'};
  const service = first(query.service) || first(query.interest);
  const interest = inquiryTopic(query);
  const standalone: Record<string,string> = {
    'virtual-tours':'tour', 'floor-plans':'floor', 'virtual-staging':'staging', 'twilight-photography':'twilight',
  };
  const ids = first(query.items)?.split(',') ?? [];
  if (service && standalone[service]) ids.push(standalone[service]);
  const initialCounts = Object.fromEntries(services.filter(s => ids.includes(s.id)).map(s => [s.id,1]));
  const initialSize = first(query.sqft) || '';
  const initialPackage = requested === 'consultation' ? 'consultation' : corePackages.find(item => item.id === (aliases[requested] ?? requested))?.id
    ?? (Object.keys(initialCounts).length ? 'custom' : undefined)
    ?? (service === 'photography' ? 'base' : interest ? 'custom' : 'pro');
  return { initialPackage, initialCounts, initialSize: /^\d{1,9}$/.test(initialSize) ? initialSize : '', interest };
}

function inquiryTopic(query: Query) {
  const service = first(query.service) || first(query.interest);
  const topic = [...serviceCategories, ...specialtyServices,
    {id:'brand-content', title:'Brand photography and video'},
    {id:'construction-media', title:'Construction media'},
  ].find(item => item.id === service)?.title;
  const bundle = bundles.find(item => item.id === first(query.bundle))?.name;
  const extras = first(query.addons)?.split(', ').filter(name => addOns.includes(name));
  return [topic, bundle, ...(extras ?? [])].filter(Boolean).join(', ');
}

export default async function Page({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<Query>}) {
  const {slug}=await params;const page=pages[slug];if(!page)notFound();const query=await searchParams;
  if (slug === 'contact') {
    return <><Header/><Contact topic={inquiryTopic(query)}/><Footer/></>;
  }
  if (slug === 'book') {
    const props = requestProps(query);
    return <><Header/><ShootRequest key={JSON.stringify(props)} {...props}/><Footer/></>;
  }
  return <><Header/><main id="main-content" className="edge-subpage edge-wrap">
    <section className="edge-page-intro">{slug==='about' && <Image className="about-brand" src="/images/new-edge-visuals.png" width={1254} height={1254} sizes="(max-width: 760px) 220px, 340px" alt="New Edge Visuals — Real estate, brands, content" />}<p className="edge-kicker">NEW EDGE VISUALS / {slug==='portfolio'?'OUR VISUALS':slug.toUpperCase()}</p><h1>{page.title}</h1><p>{page.description}</p></section>
    {slug==='portfolio'&&<><ClientFilm/><h2 className="edge-kicker">RECENT PROJECTS</h2><PhotoShowcase/></>}
    {slug==='about'&&<section className="edge-about-copy"><h2>A shared eye for <em>possibility.</em></h2><p>Our background brings together real estate, construction, and visual production. Marcela focuses on photography and videography, while her co-founder focuses on business development, relationships, and strategy.</p><h2>Made for your <em>next chapter.</em></h2><p>We’re building a thoughtful approach to property photography, cinematic video, and brand content. Our focus is simple: understand your project, find its character, and create visuals that help it stand out.</p><div className="edge-actions" style={{marginTop:30}}><Link href="/services" className="edge-button">Explore our services</Link><Link href="/contact" className="edge-text-link">Start a conversation</Link></div></section>}
  </main><Footer/></>;
}
