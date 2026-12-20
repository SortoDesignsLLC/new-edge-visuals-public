import type { MetadataRoute } from 'next';
import { isPublicSite, siteOrigin } from './share-metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublicSite) return [];
  return ['/', '/services', '/packages', '/portfolio', '/about', '/contact', '/book']
    .map(path => ({ url: new URL(path, siteOrigin).href }));
}
