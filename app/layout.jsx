import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Nav from '../components/shared/Nav';
import Footer from '../components/shared/Footer';
import RevealManager from '../components/shared/RevealManager';
import ScrollTop from '../components/shared/ScrollTop';
import MobileTicketBar from '../components/shared/MobileTicketBar';
import CookieConsent from '../components/shared/CookieConsent';
import { BASE, SITE_URL, OG_IMAGE } from '../lib/site';
import { SPEAKER_COUNT } from '../lib/event';

// Fonts are downloaded at build time and served from this site, so no
// request goes to Google when a page loads.
const serif = Cormorant_Garamond({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
});
const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

export const metadata = {
  metadataBase: new URL(SITE_URL + '/'),
  title: {
    default: 'Irish Hypnotherapy Conference 2027 | Dublin · 16–18 April',
    template: '%s | IHC 2027',
  },
  description:
    `Ireland's hypnotherapy conference: three days of training with ${SPEAKER_COUNT} international speakers, workshops and the gala awards dinner. Dublin, 16 to 18 April 2027.`,
  icons: {
    icon: [{ url: `${BASE}/favicon-48.png`, sizes: '48x48', type: 'image/png' }],
    apple: [{ url: `${BASE}/apple-touch-icon.png` }],
  },
  openGraph: {
    type: 'website',
    siteName: 'Irish Hypnotherapy Conference 2027',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
  // Google Search Console ownership check: keep this in place or access is lost
  verification: { google: '_ULmoiAD3HxvnEwZUNh72DFEP9jGfcjBw_Vy_evsr7A' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Mark JS as available before first paint so reveal animations only hide
            content when a script can bring it back; without JS everything stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <CookieConsent />
        <Nav />
        {children}
        <Footer />
        <ScrollTop />
        <MobileTicketBar />
        <RevealManager />
      </body>
    </html>
  );
}
