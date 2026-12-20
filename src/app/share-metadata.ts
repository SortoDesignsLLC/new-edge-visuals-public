import type { Metadata } from 'next';

const siteName = 'New Edge Visuals';

function resolveOrigin() {
  const configured = process.env.SITE_URL?.trim();
  if (configured) {
    const url = new URL(configured);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
      throw new Error('SITE_URL must be a public HTTP or HTTPS site address.');
    }
    return new URL(url.origin);
  }

  // The production alias can still point to a previous build during a preview.
  const host = process.env.VERCEL_ENV === 'preview'
    ? process.env.VERCEL_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (host) return new URL('https://' + host);
  if (process.env.NODE_ENV === 'development') {
    return new URL('http://localhost:' + (process.env.PORT || '3000'));
  }
}

export const siteOrigin = resolveOrigin();
export const isPublicSite = (siteOrigin?.origin === 'https://www.newedgevisuals.com'
  || siteOrigin?.origin === 'https://newedgevisuals.com')
  && process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview';

const images = siteOrigin ? [{
  url: new URL('/social/new-edge-visuals.jpg', siteOrigin),
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'New Edge Visuals house and drone logo beside a sunlit dining room with a floating staircase.',
}] : undefined;

export function pageMetadata(path: string, page: {title: string; description: string}): Metadata {
  const title = path === '/' ? page.title : page.title + ' | ' + siteName;
  const { description } = page;
  return {
    title,
    description,
    alternates: isPublicSite ? { canonical: path } : undefined,
    openGraph: {
      type: 'website',
      siteName,
      locale: 'en_US',
      url: siteOrigin ? new URL(path, siteOrigin) : undefined,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
