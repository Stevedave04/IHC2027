import Link from 'next/link';
import '../privacy-policy/privacy-policy.css';
import { OG_IMAGE } from '../../lib/site';
import { CONTACT_EMAIL } from '../../lib/contact';

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const DESC =
  'How we make the Irish Hypnotherapy Conference website accessible, what we know still needs work, and how to tell us about a problem.';

export const metadata = {
  title: 'Accessibility Statement',
  description: DESC,
  alternates: { canonical: '/accessibility' },
  openGraph: { title: 'Accessibility Statement', description: DESC, url: '/accessibility', images: [OG_IMAGE] },
};

export default function Page() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-ghost" aria-hidden="true">Access</div>
        <p className="page-eyebrow">Irish Hypnotherapy Conference 2027</p>
        <h1 className="page-title">Accessibility<br /><strong style={{ fontWeight: 700, fontStyle: 'normal' }}>Statement</strong></h1>
        <p className="page-updated">Updated December 2026</p>
      </div>

      <main id="main">
        <div className="pp-wrap">
          <p className="pp-intro">
            We want everyone to be able to use this website, including people who use a screen reader,
            a keyboard instead of a mouse, screen magnification or voice control. This statement explains
            what we have done, what we know still needs work, and how to contact us if something gets in
            your way.
          </p>

          <article className="pp-section">
            <span className="pp-section-num">01</span>
            <h2>Our Standard</h2>
            <p>
              We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. These are the
              internationally recognised guidelines for making websites usable by people with disabilities.
            </p>
          </article>

          <article className="pp-section">
            <span className="pp-section-num">02</span>
            <h2>What We Have Done</h2>
            <ul className="pp-list">
              <li>Every page has a clear heading structure and a &ldquo;Skip to content&rdquo; link.</li>
              <li>Menus, the programme tabs, the FAQ and all forms can be used with a keyboard alone, with a visible focus outline.</li>
              <li>Text and controls meet the WCAG contrast ratios against their backgrounds.</li>
              <li>Images that carry information have text alternatives. Decorative images are hidden from screen readers.</li>
              <li>Forms have labels on every field and explain any errors in words.</li>
              <li>Pages work on screens as narrow as 320 pixels without scrolling sideways.</li>
              <li>If your device is set to reduce motion, animations are switched off. The rotating testimonials can be paused.</li>
              <li>The only banner asks about analytics cookies. It can be answered with a keyboard, does not block the page and stays away once you choose.</li>
            </ul>
          </article>

          <article className="pp-section">
            <span className="pp-section-num">03</span>
            <h2>How We Tested</h2>
            <p>
              In December 2026 we checked every page type with automated tests and by hand using a keyboard,
              at screen widths from 320 to 1920 pixels, in Chrome and in WebKit, the engine behind Safari.
              We have not yet tested with screen readers such as VoiceOver, NVDA or TalkBack. We plan to
              do this before the conference.
            </p>
          </article>

          <article className="pp-section">
            <span className="pp-section-num">04</span>
            <h2>Known Limitations</h2>
            <ul className="pp-list">
              <li>
                <strong>Ticket checkout.</strong> Tickets are bought on a payment page run by Stripe. We cannot
                change how that page is built, though Stripe works to meet recognised accessibility standards. If you have any difficulty booking, email us and we will book for you.
              </li>
              <li>
                <strong>Links to other websites.</strong> We link to hotels, speakers&rsquo; own sites and
                places to visit in Dublin. We are not responsible for how accessible those sites are.
              </li>
            </ul>
          </article>

          <article className="pp-section">
            <span className="pp-section-num">05</span>
            <h2>Accessibility at the Conference</h2>
            <p>
              This statement covers the website. For the event itself at Clayton Hotel Liffey Valley, please
              tell us about any access needs before the conference, such as seating, hearing support or
              dietary requirements, and we will work with the venue to make arrangements. See the{' '}
              <Link href="/#faq">FAQ</Link> for venue details.
            </p>
          </article>

          <div className="pp-rights" role="complementary" aria-label="Contact us about accessibility">
            <span className="pp-rights-label">Tell Us About a Problem</span>
            <p>
              If you find something on this website that you cannot use, or you need information in a
              different format, email <Mail />. Tell us the page and what went wrong, and we will reply
              within five working days.
            </p>
            <p>We review this statement regularly and will update it before the conference in April 2027.</p>
          </div>
        </div>
      </main>
    </>
  );
}
