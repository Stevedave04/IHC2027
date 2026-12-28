import Link from 'next/link';
import { webpSources, SPEAKER_WIDTHS, JOINT_WIDTHS } from '../../lib/images';
import { KEYNOTES, DAY_LABELS } from '../../lib/speakers';

// Square crop focus for each portrait (the source photos are different shapes)
const PHOTO_FOCUS = {
  'john-scanlon': '50% 40%',
  'melissa-tiers': '50% 50%',
  'mike-mandel': '50% 14%',
};

// Slugs whose original is large enough for a 720 variant (see scripts/optimise-images.py).
const HIRES_PHOTOS = new Set(['john-scanlon', 'melissa-tiers']);

const firstSentence = text => (text.match(/^.+?[.!?](\s|$)/) || [text])[0].trim();

function slot(s) {
  if (!s.day) return 'Date to be announced';
  const d = DAY_LABELS[s.day];
  return [d.long || d.short, s.start].filter(Boolean).join(' · ');
}

function JointCard({ s }) {
  return (
    <Link prefetch={false} href={`/speakers/${s.slug}`} className="joint-card reveal">
      <span className="joint-photo">
        {s.photo && (
          <img width="480" height="480" {...webpSources(s.photo, HIRES_PHOTOS.has(s.slug) ? JOINT_WIDTHS : SPEAKER_WIDTHS)} sizes="(max-width:768px) 90vw, 30vw" alt={`Portrait of ${s.name}`} style={{ objectPosition: PHOTO_FOCUS[s.slug] || 'center top' }} loading="lazy" />
        )}
      </span>
      <span className="joint-body">
        <span className="joint-when">{slot(s)}</span>
        <h3 className="joint-name">{s.name}</h3>
        <span className="joint-title">{s.session || 'Joint session to be announced'}</span>
        <span className="joint-teaser">{firstSentence(s.bio)}</span>
        <span className="joint-cue">View profile<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><line x1="0" y1="5" x2="13" y2="5" /><polyline points="9 1 14 5 9 9" /></svg></span>
      </span>
    </Link>
  );
}

export default function JointSessions() {
  return (
    <section className="dark-section joint-band" id="joint-sessions" aria-labelledby="joint-hl">
      <div className="section-wrap-wide">
        <div className="joint-head">
          <div className="eyebrow reveal">Joint sessions</div>
          <h2 className="joint-hl reveal" id="joint-hl">One room.<br /><em>Every afternoon.</em></h2>
          <p className="joint-intro reveal">Each afternoon, every delegate comes together in Room 1 for a joint session. Three speakers, three days, one shared experience.</p>
        </div>
        <div className="joint-grid">
          {KEYNOTES.map(s => <JointCard s={s} key={s.slug} />)}
        </div>
      </div>
    </section>
  );
}
