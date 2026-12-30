import { webpSources, PHOTO_WIDTHS } from '../../lib/images';

const FEATURE = {
  src: '/images/gallery/plenary-audience.jpg',
  alt: 'Delegates filling the main room at the Irish Hypnotherapy Conference 2025',
  caption: 'A full house in the main room, IHC 2025',
};

const PHOTOS = [
  {
    src: '/images/gallery/session-presentation.jpg',
    alt: 'A speaker presenting to delegates beside a large screen at IHC 2025',
    caption: 'A session in full flow',
  },
  {
    src: '/images/gallery/delegates-networking.jpg',
    alt: 'Two delegates chatting and smiling between sessions at IHC 2025',
    caption: 'Delegates between sessions',
  },
  {
    src: '/images/gallery/speaker-room.jpg',
    alt: 'A speaker addressing a seated audience at IHC 2025',
    caption: 'A speaker takes the room',
  },
  {
    src: '/images/gallery/delegates-welcome.jpg',
    alt: 'Two delegates at the welcome desk in front of the Clayton Hotel backdrop',
    caption: 'Old friends and new at IHC 2025',
  },
  {
    src: '/images/gallery/workshop-exercise.jpg',
    alt: 'Delegates standing in a circle for a hands-on group exercise at IHC 2025',
    caption: 'A hands-on group exercise',
  },
  {
    src: '/images/gallery/networking-break.jpg',
    alt: 'Delegates talking over coffee during a break at IHC 2025',
    caption: 'Conversations over coffee',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery-section light-section" aria-labelledby="gallery-hl">
      <div className="section-wrap">
        <div className="eyebrow reveal">From IHC 2025</div>
        <h2 className="reveal" id="gallery-hl" style={{ fontSize: 'clamp(2.5rem,5vw,5rem)', fontWeight: 300, fontStyle: 'italic', lineHeight: 1, letterSpacing: '-.02em', color: 'var(--text)', marginBottom: '.5rem' }}>
          The atmosphere<br /><strong style={{ fontWeight: 700, fontStyle: 'normal' }}>speaks for itself</strong>
        </h2>

        <div className="gallery-grid reveal">
          <figure className="gallery-item gallery-feature">
            <span className="gallery-frame">
              <img width="1400" height="700" {...webpSources(FEATURE.src, PHOTO_WIDTHS)} sizes="(max-width:768px) 100vw, 92vw" alt={FEATURE.alt} loading="lazy" />
            </span>
            <figcaption className="gallery-caption">{FEATURE.caption}</figcaption>
          </figure>

          {PHOTOS.map(p => (
            <figure className="gallery-item" key={p.src}>
              <span className="gallery-frame">
                <img width="1400" height="933" {...webpSources(p.src, PHOTO_WIDTHS)} sizes="(max-width:768px) 100vw, 34vw" alt={p.alt} loading="lazy" />
              </span>
              <figcaption className="gallery-caption">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
