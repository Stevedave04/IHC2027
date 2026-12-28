import Link from 'next/link';
import Timetable from '../../components/programme/Timetable';
import { buildProgramme } from '../../lib/programme';
import { SPEAKER_COUNT } from '../../lib/event';
import { OG_IMAGE } from '../../lib/site';
import '../speakers/speakers.css';
import './programme.css';

const DESC = `The full three-day timetable for the Irish Hypnotherapy Conference 2027 in Dublin, 16 to 18 April: ${SPEAKER_COUNT} speakers, with the time and room for every session.`;

export const metadata = {
  title: '2027 Programme',
  description: DESC,
  alternates: { canonical: '/programme' },
  openGraph: { title: 'IHC 2027 Programme', description: DESC, url: '/programme', images: [OG_IMAGE] },
};

export default function ProgrammePage() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-ghost" aria-hidden="true">Programme</div>
        <p className="page-eyebrow">Dublin · 16–18 April 2027</p>
        <h1 className="page-title">The full<br /><strong style={{ fontWeight: 700, fontStyle: 'normal' }}>programme</strong></h1>
      </div>
      <main id="main" className="dark-section prog-page">
        <div className="prog-wrap">
          <p className="sched-intro">
            Up to four rooms running side by side each morning, Emerging Voices sessions before lunch,
            and everyone together in Room 1 for the closing joint session each afternoon. Small changes are
            possible before April. <Link href="/speakers">Browse all speakers</Link>.
          </p>
          <Timetable days={buildProgramme()} />
          <p className="prog-cta"><Link href="/#tickets" className="btn-gold">Get Tickets</Link></p>
        </div>
      </main>
    </>
  );
}
