import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SPEAKERS, DAY_LABELS, getSpeaker, initials } from '../../../lib/speakers';
import { BASE, SITE_URL, OG_IMAGE, metaDescription } from '../../../lib/site';
import InterviewVideo from '../../../components/speakers/InterviewVideo';
import { INTERVIEWS, interviewLd } from '../../../lib/interviews';
import '../speakers.css';
import { webpSources, SPEAKER_WIDTHS } from '../../../lib/images';

export function generateStaticParams() {
  return SPEAKERS.map(s => ({ slug: s.slug }));
}

const summary = s => metaDescription(
  s.session
    ? `${s.name} at the Irish Hypnotherapy Conference 2027, Dublin: ${s.session}.`
    : `${s.name} is speaking at the Irish Hypnotherapy Conference 2027 in Dublin, 16 to 18 April.`,
);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getSpeaker(slug);
  if (!s) return {};
  return {
    title: `${s.name}, Speaker`,
    description: summary(s),
    alternates: { canonical: `/speakers/${s.slug}` },
    openGraph: {
      title: `${s.name} at IHC 2027`,
      description: summary(s),
      url: `/speakers/${s.slug}`,
      type: 'profile',
      images: [OG_IMAGE],
    },
  };
}

const paragraphs = bio => bio.split('\n\n');

export default async function SpeakerPage({ params }) {
  const { slug } = await params;
  const s = getSpeaker(slug);
  if (!s) notFound();

  const idx = SPEAKERS.findIndex(x => x.slug === s.slug);
  const prev = SPEAKERS[(idx - 1 + SPEAKERS.length) % SPEAKERS.length];
  const next = SPEAKERS[(idx + 1) % SPEAKERS.length];

  const interview = INTERVIEWS[s.slug];

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: s.name,
    description: paragraphs(s.bio).length > 1 ? summary(s) : s.bio,
    ...(s.site ? { url: `https://${s.site}` } : {}),
    ...(s.links ? { sameAs: s.links.map(l => l.url) } : {}),
    ...(s.photo ? { image: `${SITE_URL}${BASE}${s.photo}` } : {}),
    performerIn: { '@type': 'Event', name: 'Irish Hypnotherapy Conference 2027', startDate: '2027-04-16' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      {interview && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(interviewLd(interview, s.name)) }} />}
      <div className="page-header">
        <div className="page-header-ghost" aria-hidden="true">{initials(s.name)}</div>
        <p className="page-eyebrow">{s.keynote ? 'Joint Session Speaker' : 'Speaker'} · IHC 2027</p>
        <h1 className="page-title">{s.name}</h1>
      </div>
      <main id="main">
        <div className="prof-wrap">
          <div className="prof-photo">
            {s.photo
              ? <img width="480" height="600" {...webpSources(s.photo, SPEAKER_WIDTHS)} sizes="(max-width:820px) 90vw, 420px" alt={`Portrait of ${s.name}`} fetchPriority="high" />
              : <span aria-hidden="true">{initials(s.name)}</span>}
          </div>

          <div>
            <p className="prof-label">About</p>
            <div className="prof-bio">
              {paragraphs(s.bio).map(text => <p key={text}>{text}</p>)}
            </div>
            {s.site && (
              <a className="prof-site" href={`https://${s.site}`} target="_blank" rel="noopener noreferrer">
                {s.site} <span aria-hidden="true">↗</span>
              </a>
            )}
            {s.links && (
              <ul className="prof-links" aria-label={`Follow ${s.name}`}>
                {s.links.map(({ label, url }) => (
                  <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>
                ))}
              </ul>
            )}

            <section className="prof-session" aria-labelledby="prof-session-hl">
              <p className="prof-label">{s.keynote ? 'Joint session' : 'Session'}</p>
              <h2 className="prof-session-title" id="prof-session-hl">
                {s.session || 'Session details to be announced'}
              </h2>
              <dl className="prof-meta">
                <div><dt>Day</dt><dd>{s.day ? DAY_LABELS[s.day].long : 'TBC'}</dd></div>
                <div><dt>Time</dt><dd>{s.start ? `${s.start} to ${s.end}` : 'TBC'}</dd></div>
                <div><dt>Room</dt><dd>{s.room || 'TBC'}</dd></div>
              </dl>
              {s.emerging && <p className="prof-note">Part of the Emerging Voices sessions.</p>}
              <p className="prof-note">Small changes to the programme are possible before April. <Link href="/programme">See the full programme</Link>.</p>
            </section>

            {interview && <InterviewVideo video={interview} name={s.name} photo={s.photo} />}

            <div className="prof-actions">
              <Link href="/#tickets" className="btn-gold">Get Tickets</Link>
              <Link href="/speakers" className="prof-back">All speakers</Link>
            </div>
          </div>

          <nav className="prof-nav" aria-label="More speakers">
            <Link prefetch={false} href={`/speakers/${prev.slug}`}><span>Previous</span>{prev.name}</Link>
            <Link prefetch={false} href={`/speakers/${next.slug}`} style={{ textAlign: 'right' }}><span>Next</span>{next.name}</Link>
          </nav>
        </div>
      </main>
    </>
  );
}
