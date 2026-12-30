import { SITE_URL } from '../lib/site';
import { SPEAKERS } from '../lib/speakers';
import { POSTS } from '../lib/posts';

export const dynamic = 'force-static';

const PAGES = [
  ['/', 1],
  ['/programme', 0.9],
  ['/speakers', 0.9],
  ['/workshops', 0.8],
  ['/sponsorship', 0.7],
  ['/blog', 0.6],
  ['/code-of-conduct', 0.3],
  ['/privacy-policy', 0.3],
  ['/refund-policy', 0.3],
  ['/accessibility', 0.3],
];

/** Built from the same data as the pages, so new speakers and posts are always listed. */
export default function sitemap() {
  return [
    ...PAGES,
    ...SPEAKERS.map(({ slug }) => [`/speakers/${slug}`, 0.6]),
    ...POSTS.map(({ slug }) => [`/blog/${slug}`, 0.5]),
  ].map(([path, priority]) => ({ url: `${SITE_URL}${path}`, priority }));
}
