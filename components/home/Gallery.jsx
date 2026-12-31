import { webpSources, PHOTO_WIDTHS } from '../../lib/images';

const FEATURE = {
  src: '/images/gallery/plenary-audience.jpg',
  width: 1600,
  height: 745,
  alt: 'Delegates filling the main room at the Irish Hypnotherapy Conference 2025',
  caption: 'A full house in the main room, IHC 2025',
};

/** Three photos to a row on wide screens. */
const PHOTOS = [
  {
    src: '/images/gallery/session-presentation.jpg',
    width: 1600,
    height: 1158,
    alt: 'A speaker presenting to delegates beside a large screen at IHC 2025',
    caption: 'A session in full flow',
  },
  {
    src: '/images/gallery/delegates-networking.jpg',
    width: 1600,
    height: 1138,
    alt: 'Two delegates chatting and smiling between sessions at IHC 2025',
    caption: 'Delegates between sessions',
  },
  {
    src: '/images/gallery/speaker-room.jpg',
    width: 1600,
    height: 1123,
    alt: 'A speaker addressing a seated audience at IHC 2025',
    caption: 'A speaker takes the room',
  },
  {
    src: '/images/gallery/delegates-welcome.jpg',
    width: 1600,
    height: 1455,
    alt: 'Two delegates at the welcome desk in front of the Clayton Hotel backdrop',
    caption: 'Old friends and new at IHC 2025',
  },
  {
    src: '/images/gallery/workshop-exercise.jpg',
    width: 1600,
    height: 637,
    alt: 'Delegates standing in a circle for a hands-on group exercise at IHC 2025',
    caption: 'A hands-on group exercise',
  },
  {
    src: '/images/gallery/networking-break.jpg',
    width: 1600,
    height: 934,
    alt: 'Delegates talking over coffee during a break at IHC 2025',
    caption: 'Conversations over coffee',
  },
];

const PHOTOS_PER_ROW = 3;
const ROWS = Array.from(
  { length: Math.ceil(PHOTOS.length / PHOTOS_PER_ROW) },
  (_, i) => PHOTOS.slice(i * PHOTOS_PER_ROW, (i + 1) * PHOTOS_PER_ROW),
);

/** Each photo keeps its own shape, so nobody is cropped out of the frame. */
function Photo({ photo, sizes }) {
  const { src, width, height, alt, caption } = photo;
  return (
    <figure className="gallery-item" style={{ '--ratio': (width / height).toFixed(4) }}>
      <span className="gallery-frame">
        <img width={width} height={height} {...webpSources(src, PHOTO_WIDTHS)} sizes={sizes} alt={alt} loading="lazy" />
      </span>
      <figcaption className="gallery-caption">{caption}</figcaption>
    </figure>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="gallery-section light-section" aria-labelledby="gallery-hl">
      <div className="section-wrap">
        <div className="eyebrow reveal">From IHC 2025</div>
        <h2 className="reveal" id="gallery-hl" style={{ fontSize: 'clamp(2.5rem,5vw,5rem)', fontWeight: 300, fontStyle: 'italic', lineHeight: 1, letterSpacing: '-.02em', color: 'var(--text)', marginBottom: '.5rem' }}>
          The atmosphere<br /><strong style={{ fontWeight: 700, fontStyle: 'normal' }}>speaks for itself</strong>
        </h2>

        <div className="gallery-grid reveal">
          <div className="gallery-row">
            <Photo photo={FEATURE} sizes="92vw" />
          </div>
          {ROWS.map(row => (
            <div className="gallery-row" key={row[0].src}>
              {row.map(p => <Photo key={p.src} photo={p} sizes="(max-width:900px) 84vw, 45vw" />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
