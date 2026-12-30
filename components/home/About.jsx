import { webpSources, PHOTO_WIDTHS } from '../../lib/images';
import { SPEAKER_COUNT } from '../../lib/event';

export default function About() {
  return (
    <>
<section className="dark-section" id="about" aria-labelledby="about-hl">
<div className="section-wrap">
  <div className="about-grid">
    <div className="about-left">
      <div className="about-index reveal" aria-hidden="true">01</div>
      <blockquote className="about-pull reveal">
        “Ireland’s only conference where 200+ hypnotherapy professionals meet the world’s leading voices, then go home better.”
      </blockquote>
      <p className="about-sub reveal">Irish Hypnotherapy Conference</p>
      <figure className="about-photo reveal">
        <img
          width="2000"
          height="1294"
          {...webpSources('/images/atmosphere/delegates-handshake.jpg', PHOTO_WIDTHS)}
          sizes="(max-width:1100px) 92vw, 36vw"
          alt="Two delegates shaking hands across the welcome desk while others look on"
          loading="lazy"
        />
        <figcaption>At the welcome desk, IHC 2025</figcaption>
      </figure>
    </div>
    <div className="about-right">
      <div className="eyebrow reveal">About the Conference</div>
      <h2 className="about-headline reveal" id="about-hl">
        You work hard at your practice. The training you deserve is harder to find.
      </h2>
      <p className="about-body reveal">
        World-class training, honest peer conversation, and access to the researchers pushing this field forward, that is harder to find than it should be. IHC 2027 is where Irish practitioners come to close that gap. Three days, {SPEAKER_COUNT} international speakers, and a community that understands exactly what you do.
      </p>
      <p className="about-body reveal">
        The 2027 theme is <strong>Empowering Connections, Advancing Expertise, Embracing Clarity</strong>: our most ambitious programme to date, with {SPEAKER_COUNT} speakers across up to four rooms.
      </p>
      <div className="about-pillars">
        <div className="pillar-row reveal">
          <span className="pillar-num">01</span>
          <div className="pillar-text">
            <strong>Global Expertise, Local Community</strong>
            <p>World-class speakers sharing leading-edge techniques with Irish practitioners.</p>
          </div>
        </div>
        <div className="pillar-row reveal">
          <span className="pillar-num">02</span>
          <div className="pillar-text">
            <strong>CPD Through the EAPH</strong>
            <p>Hours spent at the conference can be logged as CPD through the European Association of Professional Hypnotherapists (EAPH).</p>
          </div>
        </div>
        <div className="pillar-row reveal">
          <span className="pillar-num">03</span>
          <div className="pillar-text">
            <strong>Meaningful Connections</strong>
            <p>Structured networking, workshops and the celebrated Gala Dinner.</p>
          </div>
        </div>
      </div>
      <figure className="about-accred reveal">
        <img
          width="250"
          height="87"
          {...webpSources('/images/eaph-accredited-member.jpg', [250])}
          alt="European Association of Professional Hypnotherapists, Accredited Member"
          loading="lazy"
        />
      </figure>
    </div>
  </div>
</div>
</section>
    </>
  );
}
