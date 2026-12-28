import { webpSources, BAND_WIDTHS } from '../../lib/images';

/** Full-width conference photo between homepage sections. */
export default function PhotoBand({ src, width, height, alt, caption }) {
  return (
    <figure className="photo-band">
      <img width={width} height={height} {...webpSources(src, BAND_WIDTHS)} sizes="100vw" alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
