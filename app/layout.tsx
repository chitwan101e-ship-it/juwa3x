import type { Metadata } from 'next';
import './globals.css';
import {SiteHeader, SiteFooter} from './site-shell';
import {JoinNowPopup} from './join-now';
import {SponsorBar} from './partner-offer';
import {origin, jsonLd} from './seo';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {default: 'JUWA3X | Juwa 777 Guides for Download, Login & Games', template: '%s'},
  description: 'Juwa 777 guides on juwa3x.com for Android and iPhone download, login, slots, fish games, keno, and the FAQ. 18+.',
  icons: {icon: [{url: '/favicon.png', type: 'image/png', sizes: '48x48'}], shortcut: '/favicon.png', apple: {url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png'}},
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Outfit:wght@500;700;800&display=swap"/>
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader/>
        <div id="main-content">{children}</div>
        <SiteFooter/>
        <SponsorBar/>
        <JoinNowPopup/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd({'@context': 'https://schema.org', '@type': 'WebSite', name: 'JUWA3X', url: origin, description: 'Independent Juwa 777 setup, login and game guides from JUWA3X.', alternateName: 'juwa3x.com'})}}/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd({'@context': 'https://schema.org', '@type': 'Organization', name: 'JUWA3X', url: origin, logo: origin + '/art/juwa3x-logo.png', description: 'Juwa 777 guides, game covers, and download help on juwa3x.com.'})}}/>
      </body>
    </html>
  );
}
