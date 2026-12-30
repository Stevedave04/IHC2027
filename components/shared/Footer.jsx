import Link from 'next/link';
import { LOGO_SRC } from '../../lib/images';
import { SOCIAL_LINKS } from '../../lib/social';
import CookieSettingsButton from './CookieSettingsButton';

/** Current year, set each time the site is built. */
const COPYRIGHT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-logo">
              <img width="160" height="150" src={LOGO_SRC} loading="lazy" alt="IHC" />
              <div className="footer-logo-name">
                Irish Hypnotherapy Conference<span>Dublin · 16–18 April 2027</span>
              </div>
            </div>
            <p className="footer-desc">
              Ireland&rsquo;s premier gathering for hypnotherapy professionals. Advancing the science
              and art of hypnotherapy through world-class education, community and connection.
            </p>
            <ul className="footer-social" aria-label="Follow the conference">
              {SOCIAL_LINKS.map(({ label, url }) => (
                <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer-col-title">Conference</h2>
            <ul className="footer-links">
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/#speakers">Speakers</Link></li>
              <li><Link href="/programme">Programme</Link></li>
              <li><Link href="/#awards">Awards</Link></li>
              <li><Link href="/#venue">Venue</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="footer-col-title">Tickets</h2>
            <ul className="footer-links">
              <li><Link href="/#tickets">Compare Passes</Link></li>
              <li><Link href="/speakers">Speakers</Link></li>
              <li><Link href="/#faq">Group Bookings</Link></li>
              <li><Link href="/refund-policy">Refunds</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="footer-col-title">Information</h2>
            <ul className="footer-links">
              <li><Link href="/blog">Blog</Link></li>
              <li>
                <Link href="/#gallery">Gallery</Link>
              </li>
              <li><Link href="/workshops">Workshops</Link></li>
              <li><Link href="/#contact">Contact Us</Link></li>
              <li><Link href="/sponsorship">Sponsorship</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© {COPYRIGHT_YEAR} Irish Hypnotherapy Conference. All rights reserved.</p>
          <ul className="footer-policies">
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/refund-policy">Refund Policy</Link></li>
            <li><Link href="/code-of-conduct">Code of Conduct</Link></li>
            <li><Link href="/accessibility">Accessibility</Link></li>
            <li><CookieSettingsButton /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
