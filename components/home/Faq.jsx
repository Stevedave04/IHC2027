'use client';

import { useState } from 'react';
import Link from 'next/link';

const EMAIL = 'john@irishhypnotherapyconference.ie';
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const ITEMS = [
  ['What does a ticket include?',
    <>There are two passes. The Conference Only Pass (€400) gives you every session from Friday to Sunday, with a buffet lunch on all three days and tea and coffee throughout. The Full 3 Day Pass (€450) adds the Saturday Gala Dinner and the evening entertainment. Both are booked through our secure checkout.</>],
  ['Are group bookings available, and is there a discount?',
    <>Group bookings are welcome. For parties of 5 or more, please contact us directly at <Mail /> to discuss pricing and logistics.</>],
  ['What is the refund and cancellation policy?',
    <>Full refunds are available up to 30 days before the conference. A 50% refund applies between 14 and 30 days prior. No refunds are issued within 14 days of the start date. Tickets are fully transferable at no extra charge. See our <Link href="/refund-policy">Refund Policy</Link> for full details.</>],
  ['Is the Gala Dinner included?',
    <>The Saturday evening Gala Dinner is included in the Full 3 Day Pass (€450). It is not part of the Conference Only Pass.</>],
  ['Is the venue fully accessible?',
    <>Yes. Clayton Hotel Liffey Valley is fully accessible with step-free access throughout, accessible restrooms, and designated parking. If you have specific accessibility requirements, please contact us in advance and we will ensure appropriate arrangements are in place.</>],
  ['Are there accommodation deals at the Clayton Hotel?',
    <>Delegate room rates are available at the conference venue. Mention the Irish Hypnotherapy Conference 2027 when booking direct with the hotel, or contact us for details of the room block arrangement once confirmed.</>],
  ['Is the full programme available?',
    <>Yes. The full 2027 programme is published, with the day, time and room for every session. See the <Link href="/programme">programme page</Link> or <Link href="/speakers">browse all speakers</Link>. Small changes are possible before April.</>],
  ['Is there a student or early-career rate?',
    <>We offer a limited number of reduced-rate places for student hypnotherapists and those in their first year of practice. Please email <Mail /> with a brief note on your situation to enquire about availability.</>],
];

// plain-text copies of the answers so the filter can search them
const SEARCH_TEXT = [
  'ticket include price €400 €450 conference only full pass three days sessions gala dinner lunch tea coffee',
  'group bookings discount parties 5 contact pricing logistics email',
  'refund cancellation policy 30 days 50% 14 days transferable',
  'gala dinner saturday included full pass',
  'venue accessible clayton hotel liffey valley step-free restrooms parking accessibility',
  'accommodation deals clayton hotel delegate room rates booking',
  'full programme schedule published times rooms speakers joint sessions',
  'student early-career rate reduced places first year practice email',
];

// Plain-text answers for FAQPage structured data. Keep in step with ITEMS.
const PLAIN_ANSWERS = [
  'There are two passes. The Conference Only Pass (€400) gives you every session from Friday to Sunday, with a buffet lunch on all three days and tea and coffee throughout. The Full 3 Day Pass (€450) adds the Saturday Gala Dinner and the evening entertainment. Both are booked through our secure checkout.',
  `Group bookings are welcome. For parties of 5 or more, please contact us directly at ${EMAIL} to discuss pricing and logistics.`,
  'Full refunds are available up to 30 days before the conference. A 50% refund applies between 14 and 30 days prior. No refunds are issued within 14 days of the start date. Tickets are fully transferable at no extra charge.',
  'The Saturday evening Gala Dinner is included in the Full 3 Day Pass (€450). It is not part of the Conference Only Pass.',
  'Yes. Clayton Hotel Liffey Valley is fully accessible with step-free access throughout, accessible restrooms, and designated parking. If you have specific accessibility requirements, please contact us in advance and we will ensure appropriate arrangements are in place.',
  'Delegate room rates are available at the conference venue. Mention the Irish Hypnotherapy Conference 2027 when booking direct with the hotel, or contact us for details of the room block arrangement once confirmed.',
  'Yes. The full 2027 programme is published, with the day, time and room for every session. Small changes are possible before April.',
  `We offer a limited number of reduced-rate places for student hypnotherapists and those in their first year of practice. Please email ${EMAIL} with a brief note on your situation to enquire about availability.`,
];

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: ITEMS.map(([question], i) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: PLAIN_ANSWERS[i] },
  })),
};

export default function Faq() {
  const [open, setOpen] = useState(-1);
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const matches = ITEMS.map(([question], i) =>
    !q || question.toLowerCase().includes(q) || SEARCH_TEXT[i].includes(q));
  const anyMatch = matches.some(Boolean);

  return (
    <section className="dark-section" id="faq" aria-labelledby="faq-hl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
      <div className="section-wrap">
        <div className="eyebrow reveal">Frequently Asked Questions</div>
        <h2 className="reveal" id="faq-hl" style={{ fontSize: 'clamp(2.2rem,4.5vw,4.5rem)', fontWeight: 300, fontStyle: 'italic', lineHeight: 1, letterSpacing: '-.02em', color: '#fff', marginBottom: 0 }}>
          Everything<br /><strong style={{ fontWeight: 700, fontStyle: 'normal' }}>you need to know</strong>
        </h2>
        <div className="faq-search reveal">
          <label htmlFor="faq-filter" className="sr-only">Search questions</label>
          <input
            id="faq-filter"
            type="search"
            placeholder="Search questions… e.g. gala dinner, refund, parking"
            autoComplete="off"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <p className="faq-no-results" hidden={anyMatch}>
            No questions match, try a different word or <a href="#contact">ask us directly</a>.
          </p>
        </div>
        <div className="faq-grid reveal" role="list">
          {ITEMS.map(([question, answer], i) => (
            <div
              className={`faq-item${open === i ? ' open' : ''}`}
              role="listitem"
              key={question}
              style={matches[i] ? undefined : { display: 'none' }}
            >
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={open === i}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className="faq-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq-q">{question}</span>
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              <div className="faq-body" id={`faq-panel-${i}`} inert={open !== i}>
                <div className="faq-body-inner">
                  <p className="faq-answer">{answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
