// Published order form: https://book.gylrealestatemedia.com/order/grem/order
// A null rate covers an exact boundary omitted between "under N" and "N+1".
type Band = [through: number, dollars: number | null];
export type Service = {
  id: string; name: string; category: 'Video' | 'Photography' | 'Plans & editing';
  detail: string; price: number | Band[]; unit?: 'image' | 'hour'; video?: boolean;
};
export const money = (n: number) => '$' + n.toLocaleString('en-US');
export const sizes = ['Under 2,500', '2,501–5,000', '5,001+'];
const packageRates = (a: number, b: number, c: number): Band[] =>
  [[2499,a],[2500,null],[5000,b],[Infinity,c]];
const common = ['Unlimited MLS photos and a 2D floor plan','Property website and marketing templates'];
export const corePackages = [
  {id:'base', name:'Base', rates:packageRates(260,300,450), image:'parkhill-29.jpg',
    detail:'MLS photos + floor plan', includes:['mls','floor'],
    features:[...common,'One virtual twilight image','Advanced editing and blue skies']},
  {id:'pro', name:'Pro', rates:packageRates(625,700,790), image:'parkhill-18.jpg',
    detail:'Photos, 3D tour + agent reel', includes:['mls','floor','tour','agent'],
    features:[...common,'One virtual twilight image','3D tour and agent walkthrough reel']},
  {id:'plus', name:'Plus', rates:packageRates(880,980,1100), image:'great-room.png',
    detail:'Premium film, 3D tour + drone', includes:['mls','floor','tour','premium'],
    features:[...common,'Two virtual twilight images','3D tour, premium film and drone coverage where permitted','Advanced editing and blue skies']},
];

export const services: Service[] = [
  {id:'transformation',category:'Video',name:'Transformation video',detail:'Before and after filming across two visits',price:550,video:true},
  {id:'premium',category:'Video',name:'Premium listing video',detail:'60+ seconds with optional narration or on-camera agent',price:400,video:true},
  {id:'agent',category:'Video',name:'Agent walkthrough reel',detail:'Vertical tour with the agent on camera',price:275,video:true},
  {id:'reel',category:'Video',name:'Walkthrough reel',detail:'Vertical property tour without an agent',price:[[1499,175],[1500,null],[3500,200],[Infinity,250]],video:true},
  {id:'event',category:'Video',name:'Event video coverage',detail:'Hourly coverage with an edited recap',price:250,unit:'hour',video:true},
  {id:'clip',category:'Video',name:'Coming soon clip',detail:'10–20 second teaser · Requires a video',price:40},
  {id:'mls',category:'Photography',name:'Unlimited MLS photos',detail:'Edited listing images, website and marketing kit',price:[[1500,175],[2500,200],[5000,250],[Infinity,325]]},
  {id:'exterior',category:'Photography',name:'Coming soon photos',detail:'5–7 exterior images',price:150},
  {id:'community',category:'Photography',name:'Community photos',detail:'Neighborhood features and amenities',price:100},
  {id:'drone',category:'Photography',name:'6 drone photos',detail:'Subject to flight clearance and weather',price:135},
  {id:'twilight',category:'Photography',name:'Real twilight photos',detail:'10 images photographed at dusk',price:250},
  {id:'virtual',category:'Photography',name:'Virtual twilight',detail:'Daylight-to-dusk editing per additional image',price:30,unit:'image'},
  {id:'headshots',category:'Photography',name:'Headshots',detail:'Up to one hour with 8–10 finished images',price:400},
  {id:'floor',category:'Plans & editing',name:'2D floor plan',detail:'Property layout',price:[[3500,75],[5000,150],[Infinity,250]]},
  {id:'tour',category:'Plans & editing',name:'3D virtual tour',detail:'Zillow or Matterport walkthrough',price:[[4999,165],[5000,null],[9000,240],[11000,300],[Infinity,350]]},
  {id:'declutter',category:'Plans & editing',name:'Virtual decluttering',detail:'1 image $35 · 2 for $65 · 3 for $90',price:35,unit:'image'},
  {id:'staging',category:'Plans & editing',name:'Virtual staging',detail:'$35 per image · $25 each for 3 or more',price:35,unit:'image'},
];

export type Counts = Record<string, number>;
export function rate(bands: Band[], sqft: number) {
  return bands.find(([limit]) => sqft <= limit)?.[1] ?? null;
}
export function servicePrice(item: Service, sqft: number, count = 1) {
  if (Array.isArray(item.price)) return rate(item.price, sqft);
  if (item.id === 'declutter') return [0,35,65,90][count] ?? null;
  if (item.id === 'staging' && count >= 3) return count * 25;
  return item.price * count;
}
export function priceLabel(price: number | null, starting: boolean) {
  return price === null ? 'Confirm rate' : (starting ? 'From ' : '') + money(price);
}
export function serviceLabel(item: Service, sqft: number, count = 1) {
  return priceLabel(servicePrice(item,sqft,count),!sqft && Array.isArray(item.price));
}
export function orderFor(id: string, counts: Counts, sqft: number) {
  const pkg = corePackages.find(p => p.id === id);
  const extras = services.filter(s => counts[s.id] && !pkg?.includes.includes(s.id));
  const needsVideo = extras.some(s => s.id === 'clip') && !extras.some(s => s.video) && !['pro','plus'].includes(id);
  const lines = extras.map(s => {
    const qty = counts[s.id];
    const units = s.unit ? ' × ' + qty + ' ' + s.unit + (qty > 1 ? 's' : '') : '';
    return {name:s.name + units, amount:servicePrice(s,sqft,qty), label:serviceLabel(s,sqft,qty)};
  });
  if (pkg) {
    const amount = rate(pkg.rates,sqft);
    lines.unshift({name:pkg.name + ' package',amount,label:priceLabel(amount,!sqft)});
  }
  const bySize = !!pkg || extras.some(s => Array.isArray(s.price));
  const subtotal = lines.reduce((sum,line) => sum + (line.amount ?? 0),0);
  const total = lines.some(l => l.amount === null) ? 'Confirm rate' :
    lines.length ? priceLabel(subtotal,bySize && !sqft) : 'Quote';
  return {pkg,extras,lines,total,needsVideo};
}

export const bundles=[
  {name:'Photography + Video',description:'Listing photos and a cinematic walkthrough.',image:'service-concepts.png',crop:'right top',id:'photography-video'},
  {name:'Photography + Drone',description:'Interior photos and aerial views of the property.',image:'service-concepts.png',crop:'left bottom',id:'photography-drone'},
  {name:'Create Your Own Package',description:'Mix and match photos, video, and extras for your listing.',image:'parkhill-twilight.webp',id:'complete-listing-media'}
];
// Preserve earlier inquiry links.
export const addOns=['Twilight Photography','3D Virtual Tours','2D Floor Plans','Drone Photography & Video','Virtual Staging','Social Media Reels','Additional Edited Photos'];
export const packageFaqs=[
  ['How does booking work?','Pick a package or individual services, add your contact information, then copy your request to share. The preview does not send inquiries or reserve dates.'],
  ['Which package should I choose?','Base covers stills and a floor plan. Pro adds an agent reel and a 3D tour. Plus features a premium listing film and drone coverage where permitted.'],
  ['Can I add extra services?','Open All services to add extras or build your own order. Availability is confirmed before booking. Drone work depends on clearance, weather and location.'],
  ['Does property size affect the price?','Yes. Enter the square footage when booking to see the rate for your property. If a boundary needs confirmation, we’ll verify the rate before booking.'],
  ['How will I receive my media?','We agree on file formats and timing before the shoot.']
];
