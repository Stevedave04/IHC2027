/**
 * Single source of truth for event facts shown across the site.
 * Change a figure here and every mention updates.
 */
export const SPEAKER_COUNT = '50+';
export const ATTENDEE_COUNT = '200+';
export const YEARS_RUNNING = 4;

/**
 * 2027 passes. Checkout is a hosted Stripe Payment Link for each pass.
 * @type {ReadonlyArray<{id:string,name:string,tier:string,price:number,url:string,featured:boolean,includes:string[]}>}
 */
export const TICKETS = Object.freeze([
  {
    id: 'conference-only',
    name: 'Conference Only Pass',
    tier: 'Sessions only',
    price: 400,
    url: 'https://buy.stripe.com/9B6bJ0gYe5QOgIagiC1VK0X',
    featured: false,
    includes: [
      'Every session, Friday to Sunday',
      'Talks, workshops and panels across up to four rooms',
      'Buffet lunch on all three days',
      'Tea and coffee throughout all three days',
      'Networking with practitioners from Ireland and beyond',
    ],
  },
  {
    id: 'full',
    name: 'Full 3 Day Pass',
    tier: 'All inclusive',
    price: 450,
    url: 'https://buy.stripe.com/fZu00igYeenk3Vo1nI1VK0Y',
    featured: true,
    includes: [
      'Everything in the Conference Only Pass',
      'Gala Dinner on Saturday night',
      'Evening entertainment',
    ],
  },
]);

export const TICKET_FROM = Math.min(...TICKETS.map(t => t.price));
