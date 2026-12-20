import type { Metadata } from 'next';
import BackToTop from '@/components/back-to-top';
import { isPublicSite, pageMetadata, siteOrigin } from './share-metadata';
import './globals.css';
import './editorial.css';
import './reference.css';
import './finish.css';

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  ...pageMetadata('/', {
    title: 'New Edge Visuals | DMV Real Estate Photography & Video',
    description: 'Real estate photography, cinematic video and drone media for Maryland, Washington, DC and Northern Virginia.',
  }),
  robots: { index: isPublicSite, follow: isPublicSite },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48 64x64' },
      { url: '/icon.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple: { url: '/apple-icon.png', type: 'image/png', sizes: '180x180' },
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en" data-scroll-behavior="smooth"><body id="top">{children}<BackToTop/></body></html>;
}
