import Link from 'next/link';
import SpeakerDirectory from '../../components/speakers/SpeakerDirectory';
import { SPEAKERS } from '../../lib/speakers';
import { INTERVIEWS } from '../../lib/interviews';
import './speakers.css';
import { OG_IMAGE } from '../../lib/site';
import { SPEAKER_COUNT } from '../../lib/event';

const DESC = `Meet the ${SPEAKER_COUNT} speakers at the Irish Hypnotherapy Conference 2027 in Dublin, 16 to 18 April. Joint sessions with John Scanlon, Melissa Tiers and Mike Mandel.`;

export const metadata = {
  title: '2027 Speakers',
  description: DESC,
  alternates: { canonical: '/speakers' },
  openGraph: { title: 'IHC 2027 Speakers', description: DESC, url: '/speakers', images: [OG_IMAGE] },
};

export default function SpeakersPage() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-ghost" aria-hidden="true">Speakers</div>
        <p className="page-eyebrow">Dublin · 16–18 April 2027</p>
        <h1 className="page-title">The 2027<br /><strong style={{ fontWeight: 700, fontStyle: 'normal' }}>line-up</strong></h1>
      </div>
      <main id="main">
        <div className="spk-wrap">
          <p className="spk-intro">
            {SPEAKER_COUNT} speakers across three days and up to four rooms, from internationally known trainers
            to practitioners presenting for the first time. Every session's day, time and room is on the
            speaker's page and in the <Link href="/programme">full programme</Link>.
          </p>
          <SpeakerDirectory speakers={SPEAKERS.map(({ bio, ...rest }) => ({ ...rest, hasInterview: rest.slug in INTERVIEWS }))} />
        </div>
      </main>
    </>
  );
}
