import './privacy-policy.css';
import { OG_IMAGE } from '../../lib/site';
import { CONTACT_EMAIL } from '../../lib/contact';

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for the Irish Hypnotherapy Conference, what personal data we collect, why we collect it and your rights.",
  alternates: { canonical: '/privacy-policy' },
  openGraph: { title: "Privacy Policy", description: "Privacy Policy for the Irish Hypnotherapy Conference, what personal data we collect, why we collect it and your rights.", url: '/privacy-policy', images: [OG_IMAGE] },
};

export default function Page() {
  return (
    <>
<div className="page-header">
  <div className="page-header-ghost" aria-hidden="true">Privacy</div>
  <p className="page-eyebrow">Irish Hypnotherapy Conference 2027</p>
  <h1 className="page-title">Privacy<br/><strong style={{fontWeight:'700',fontStyle:'normal'}}>Policy</strong></h1>
  <p className="page-updated">Updated December 2026</p>
</div>


<main id="main">
<div className="pp-wrap">

  <p className="pp-intro">This policy explains what personal data the Irish Hypnotherapy Conference collects through this website, why we collect it and what your rights are. We handle your data in line with the General Data Protection Regulation (GDPR) and the Irish Data Protection Act 2018.</p>

  <article className="pp-section">
    <span className="pp-section-num">01</span>
    <h2>Who We Are</h2>
    <p>This website is run by the Irish Hypnotherapy Conference, the organiser of the annual conference held in Dublin. We are the data controller for the personal data described in this policy.</p>
    <p>The conference was founded by, and is directed by, John Scanlon, who is also the Director and Founder of Empower Hypnotherapy.</p>
    <p>For any question about your data, email <Mail />.</p>
  </article>

  <article className="pp-section">
    <span className="pp-section-num">02</span>
    <h2>What We Collect and Why</h2>
    <p><strong>Contact form.</strong> When you send us a message we receive your name, email address, subject and message. We use them only to reply to you and deal with your enquiry.</p>
    <p><strong>Email updates.</strong> When you sign up for updates we receive your email address. We use it only to send you conference news such as speaker announcements, ticket news and programme updates. You can ask us to stop at any time.</p>
    <p><strong>Tickets.</strong> Tickets are bought through a secure checkout page run by Stripe. The details you enter there, such as your name, email address and payment details, are used to take your payment, process your booking, admit you to the event and contact you about it. We do not see or store your card details; Stripe handles them.</p>
    <p><strong>Speaker enquiries.</strong> Speaker applications are closed until April 2027. If you email us about speaking, we use your details only to reply to you.</p>
    <p>We do not buy data about you, and we do not sell or rent your data to anyone.</p>
  </article>

  <article className="pp-section">
    <span className="pp-section-num">03</span>
    <h2>Our Legal Basis</h2>
    <p>We rely on your consent to send you email updates and to use Google Analytics, on our legitimate interest in answering the enquiries and applications you send us, and on the contract between us when you buy a ticket. Where the law requires us to keep records, such as accounts, we rely on that legal obligation.</p>
  </article>

  <article className="pp-section">
    <span className="pp-section-num">04</span>
    <h2 id="cookies">Cookies</h2>
    <p>This website sets its own cookies only if you accept them. If you press Accept on our banner, Google Analytics sets cookies whose names start with <strong>_ga</strong>. They recognise your browser on later visits and last for up to six months. If you decline, they are not set and Google Analytics does not load.</p>
    <p>We save your choice in your browser for six months so that we do not have to ask on every page. You can change it at any time with the Cookie settings button at the foot of every page. If you switch to Decline, we stop measuring and delete the analytics cookies.</p>
    <p>We do not use advertising cookies.</p>
    <p>Speaker interviews are hosted on YouTube, which is owned by Google. Nothing loads from YouTube until you press play. When you do, YouTube receives your IP address and may store data on your device, as set out in Google&rsquo;s own privacy policy.</p>
    <p>The Stripe checkout page is a separate site run by Stripe. It uses the cookies needed to complete and secure your payment, as set out in Stripe&rsquo;s own privacy policy.</p>
  </article>

  <article className="pp-section">
    <span className="pp-section-num">05</span>
    <h2>Analytics</h2>
    <p><strong>Google Analytics.</strong> If you accept, Google Analytics tells us which pages people visit, how they found us, what type of device they use and roughly where they are. We have turned off its advertising features. We do not send it your name, your email address or anything you type into our forms.</p>
    <p><strong>Cloudflare Web Analytics.</strong> We also use this to count visits and see which pages are useful. It does not use cookies, does not track you across other websites and does not collect personal data such as your name or email address.</p>
  </article>

  <article className="pp-section">
    <span className="pp-section-num">06</span>
    <h2>Who Handles Data for Us</h2>
    <p>We use a small number of service providers to run this site. They handle data only on our behalf:</p>
    <ul className="pp-list">
      <li><strong>Cloudflare</strong> hosts this website and provides the cookie-free visit statistics described above.</li>
      <li><strong>Google</strong> provides Google Analytics, only if you accept it.</li>
      <li><strong>Resend</strong> delivers messages from the contact and email update forms to our inbox.</li>
      <li><strong>Stripe</strong> processes ticket orders and card payments.</li>
    </ul>
    <p>Some of these providers are based outside the European Economic Area, including in the United States. Where data is transferred, it is protected by the safeguards those providers have in place under data protection law, such as standard contractual clauses.</p>
  </article>

  <article className="pp-section">
    <span className="pp-section-num">07</span>
    <h2>How Long We Keep Your Data</h2>
    <p>We keep enquiries and applications only for as long as we need them to deal with your request and run the conference. We keep your email address on our updates list until you ask us to remove it. Booking records are kept for as long as tax and accounting law requires.</p>
  </article>

  <article className="pp-section">
    <span className="pp-section-num">08</span>
    <h2>Links to Other Websites</h2>
    <p>Our pages link to other websites, such as hotels, speakers&rsquo; own sites and places to visit in Dublin. We are not responsible for how those sites handle your data, so please read their own privacy policies.</p>
  </article>

  <div className="pp-rights" role="complementary" aria-label="Your data rights">
    <span className="pp-rights-label">Your Rights</span>
    <p>You have the right to ask for a copy of the personal data we hold about you, to have it corrected or deleted, to restrict or object to how we use it, and to receive it in a portable format. Where we rely on your consent, you can withdraw it at any time.</p>
    <p>To use any of these rights, email <Mail />. We will reply within one month.</p>
    <p>If you are unhappy with how we have handled your data, you can complain to the Data Protection Commission at <a href="https://www.dataprotection.ie" target="_blank" rel="noopener">dataprotection.ie</a>.</p>
  </div>

</div>
</main>
    </>
  );
}
