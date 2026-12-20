import type { MetadataRoute } from 'next';
import { isPublicSite, siteOrigin } from './share-metadata';

export default function robots(): MetadataRoute.Robots {
  if (isPublicSite) return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteOrigin).href,
  };
  return {
    rules: [
      {
        userAgent: [
          'facebookexternalhit', 'Facebot', 'WhatsApp', 'Twitterbot', 'LinkedInBot',
          'Slackbot', 'Discordbot', 'TelegramBot', 'SkypeUriPreview', 'Applebot',
        ],
        allow: '/',
      },
      { userAgent: '*', disallow: '/' },
    ],
  };
}
