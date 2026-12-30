import './home-a.css';
import './home-b.css';

import Hero from '../components/home/Hero';
import Marquee from '../components/home/Marquee';
import Numbers from '../components/home/Numbers';
import PhotoBand from '../components/home/PhotoBand';
import About from '../components/home/About';
import Speakers from '../components/home/Speakers';
import JointSessions from '../components/home/JointSessions';
import HowItWorks from '../components/home/HowItWorks';
import Schedule from '../components/home/Schedule';
import Tickets from '../components/home/Tickets';
import Testimonials from '../components/home/Testimonials';
import Gallery from '../components/home/Gallery';
import Awards from '../components/home/Awards';
import Venue from '../components/home/Venue';
import Accommodation from '../components/home/Accommodation';
import Faq from '../components/home/Faq';
import Contact from '../components/home/Contact';
import { SITE_URL, OG_IMAGE } from '../lib/site';
import { SPEAKER_COUNT, TICKETS } from '../lib/event';
import { SPEAKERS } from '../lib/speakers';
import { ALL_EVENTS_LISTING, FACEBOOK_PAGE, YOUTUBE_CHANNEL } from '../lib/social';
import { buildProgramme } from '../lib/programme';

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/', images: [OG_IMAGE] },
};

const BASE = SITE_URL;

const EVENT_LD = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Irish Hypnotherapy Conference 2027',
  sameAs: ALL_EVENTS_LISTING,
  startDate: '2027-04-16T09:00:00+01:00',
  endDate: '2027-04-18T17:00:00+01:00',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: 'Clayton Hotel Liffey Valley',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Fonthill Road, Liffey Valley',
      addressLocality: 'Dublin',
      postalCode: 'D22 X4W6',
      addressCountry: 'IE',
    },
  },
  image: [`${BASE}/og-2027.jpg`],
  description:
    `Ireland's hypnotherapy conference: three days of training with ${SPEAKER_COUNT} international speakers, workshops and the gala awards dinner. Dublin, 16 to 18 April 2027.`,
  offers: TICKETS.map(t => ({
    '@type': 'Offer', name: t.name, price: String(t.price), priceCurrency: 'EUR', url: t.url,
    availability: 'https://schema.org/InStock', validFrom: '2026-01-01',
  })),
  performer: SPEAKERS.map(s => ({ '@type': 'Person', name: s.name, url: `${BASE}/speakers/${s.slug}` })),
  organizer: { '@type': 'Organization', name: 'Irish Hypnotherapy Conference', url: 'https://irishhypnotherapyconference.ie', sameAs: [FACEBOOK_PAGE, YOUTUBE_CHANNEL], founder: { '@type': 'Person', name: 'John Scanlon' } },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(EVENT_LD) }} />
      <main id="main">
      <Hero />
      <Marquee />
      <Numbers />
      <PhotoBand
        src="/images/atmosphere/full-room.jpg"
        width={2000}
        height={808}
        alt="Delegates filling a conference room while a speaker presents at IHC 2025"
        caption="IHC 2025, Dublin"
      />
      <About />
      <JointSessions />
      <Speakers />
      <HowItWorks />
      <Schedule days={buildProgramme()} />
      <PhotoBand
        src="/images/atmosphere/attentive-audience.jpg"
        width={2000}
        height={921}
        alt="Rows of delegates listening to a session at IHC 2025"
        caption="Delegates at IHC 2025"
      />
      <Tickets />
      <Testimonials />
      <Gallery />
      <Awards />
      <Venue />
      <Accommodation />
      <Faq />
      <Contact />
      </main>
    </>
  );
}
