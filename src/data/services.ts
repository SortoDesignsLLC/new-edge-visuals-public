export const featuredServices = [
  {
    id: 'photography', option: 'Sell a property', title: 'Listing photography',
    description: 'Show buyers the full layout, the natural light and the finishes up close.',
    items: ['Interior and exterior photos', 'Residential and commercial listings', 'Luxury homes and new builds'],
    image: '/images/parkhill-foyer.webp', alt: 'Parkhill living room with lounge chairs and oak floors',
    href: '/book?service=photography', cta: 'Book photography',
  },
  {
    id: 'videography', option: 'Create a video', title: 'Property films',
    description: 'Take buyers from the front door through each room in a guided video tour.',
    items: ['Cinematic walkthroughs', 'Listing videos and vertical reels', 'On-camera agent introductions'],
    href: '/contact?service=videography', cta: 'Request a video quote',
  },
  {
    id: 'architecture', option: 'Showcase a build', title: 'Architecture & construction',
    description: 'Show how the project takes shape, from the first site visit to the final details.',
    items: ['Construction progress photos', 'Architectural interiors and exteriors', 'Custom finishes and materials'],
    image: '/images/parkhill-stairs.webp', alt: 'Open oak staircase with black steel railings at Parkhill',
    href: '/contact?service=construction-media', cta: 'Discuss your build',
  },
  {
    id: 'brand-content', option: 'Promote my business', title: 'Brand & social',
    description: 'Introduce the people behind your business on your website and social channels.',
    items: ['Agent and team portraits', 'Business profiles and promo films', 'Short-form social videos'],
    image: '/images/parkhill-twilight.webp', alt: 'Parkhill Drive home at twilight with warm window light',
    href: '/contact?service=brand-content', cta: 'Request a brand quote',
  },
] as const;

export const serviceCategories = [
  { id: 'photography', title: 'Real Estate Photography' },
  { id: 'videography', title: 'Cinematic Videography' },
  { id: 'immersive-media', title: 'Immersive Media' },
];
