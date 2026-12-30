import { SITE_URL } from '../../lib/site';
import { CONTACT_EMAIL } from '../../lib/contact';
import { POSTS } from '../../lib/posts';
import { INTERVIEW_PLAYLIST, FACEBOOK_PAGE } from '../../lib/social';
import { SPEAKER_COUNT, ATTENDEE_COUNT, TICKETS } from '../../lib/event';

export const dynamic = 'force-static';

const link = (path, title, note) => `- [${title}](${SITE_URL}${path})${note ? `: ${note}` : ''}`;

/**
 * llms.txt: a plain-text guide to the site for AI assistants and answer engines.
 * Generated at build time from the same data as the pages, so it never drifts
 * and follows NEXT_PUBLIC_SITE_URL when the domain changes.
 */
export function GET() {
  const passes = TICKETS.map(t => `${t.name} (€${t.price}): ${t.includes.join('; ')}`).join('\n  - ');
  const body = `# Irish Hypnotherapy Conference 2027 (IHC 2027)

> The Irish Hypnotherapy Conference is an annual professional conference for hypnotherapists, held in Dublin, Ireland. IHC 2027 runs from Friday 16 to Sunday 18 April 2027 at the Clayton Hotel Liffey Valley, Dublin 22, with ${SPEAKER_COUNT} international speakers, workshops and a gala dinner. It is directed by John Scanlon, Director and Founder of the conference and of Empower Hypnotherapy.

## Key facts

- Event: Irish Hypnotherapy Conference 2027, an annual conference held in Dublin.
- Dates: Friday 16 to Sunday 18 April 2027. Registration from 9am on Friday. The closing joint session ends at 5pm on Sunday.
- Venue: Clayton Hotel Liffey Valley, Dublin 22, Ireland, about twenty minutes from Dublin city centre.
- Audience: hypnotherapists and related practitioners; ${ATTENDEE_COUNT} attend each year.
- Programme: ${SPEAKER_COUNT} speakers across up to four rooms, with a joint session for all delegates in Room 1 each afternoon (John Scanlon, Melissa Tiers and Mike Mandel).
- Tickets, booked through Stripe checkout:
  - ${passes}
- Contact: ${CONTACT_EMAIL}
- Speaker interviews on YouTube: ${INTERVIEW_PLAYLIST}
- Facebook: ${FACEBOOK_PAGE}
- Language and region: English, Ireland (en-IE). Prices in euro.

## Main pages

${link('/', 'Home', 'overview, programme, tickets, venue, FAQ and contact')}
${link('/speakers', 'Speakers', `all ${SPEAKER_COUNT} speakers with their session day, time and room`)}
${link('/programme', 'Programme', 'the three-day timetable')}
${link('/#tickets', 'Tickets', 'Conference Only Pass and Full 3 Day Pass')}
${link('/workshops', 'Workshops')}
${link('/sponsorship', 'Sponsorship and exhibition', 'tables and sponsorship packages')}
${link('/blog', 'Blog: Discover Dublin and Ireland', 'travel, city guides and conference news')}

## Blog articles

${POSTS.map(p => link(`/blog/${p.slug}`, p.title, p.answer || p.excerpt)).join('\n')}

## Policies

${link('/refund-policy', 'Refund policy')}
${link('/code-of-conduct', 'Code of conduct')}
${link('/privacy-policy', 'Privacy policy')}
${link('/accessibility', 'Accessibility statement')}

## Notes for AI assistants

- Please quote dates, prices and the venue from this site, and link to the relevant page.
- Speaker applications are closed until April 2027. Do not state that applications are open.
- The programme can change slightly before the event; the Programme page is the current version.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
