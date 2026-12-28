import { webpSources, VENUE_WIDTHS } from '../../lib/images';
export default function Venue() {
  return (
    <>
<section className="light-section" id="venue" aria-labelledby="venue-hl" style={{background:'var(--parchment-2)'}}>
<div className="section-wrap">
  <div className="venue-grid">
    <div>
      <div className="eyebrow reveal">Venue</div>
      <h2 className="venue-hl reveal" id="venue-hl">Clayton Hotel<br/><strong>Liffey Valley, Dublin</strong></h2>
      <div className="venue-addr reveal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>Fonthill Road, Liffey Valley,<br/>Dublin, D22 X4W6, Ireland</span>
      </div>
      <p className="venue-body reveal">A 4-star conference hotel set just off the M50 motorway, adjacent to Liffey Valley Shopping Centre. State-of-the-art meeting and event facilities accommodating up to 300 delegates, with Globe Restaurant &amp; Bar, Red Bean Roastery café, and a full leisure centre on site. Easy access by road and rail from Dublin city centre.</p>
      <div className="venue-feats reveal">
        <div className="venue-feat">Meeting Rooms, Up to 300 Delegates</div>
        <div className="venue-feat">Globe Restaurant &amp; Bar</div>
        <div className="venue-feat">Free Parking for Ticket Holders</div>
        <div className="venue-feat">Off M50 Motorway</div>
        <div className="venue-feat">20m Heated Swimming Pool</div>
        <div className="venue-feat">Accessible Bedrooms</div>
        <div className="venue-feat">Luas Red Line Nearby</div>
        <div className="venue-feat">Red Bean Roastery On Site</div>
      </div>
    </div>
    <figure className="venue-photo reveal">
      <img
        width="800"
        height="505"
        {...webpSources('/images/venue/clayton-liffey-valley.jpg', VENUE_WIDTHS)}
        sizes="(max-width:1100px) 92vw, 44vw"
        alt="The curved entrance of the Clayton Hotel Liffey Valley under a blue sky"
        loading="lazy"
      />
      <figcaption>Clayton Hotel Liffey Valley, 16–18 April 2027</figcaption>
    </figure>
  </div>
</div>
</section>
    </>
  );
}
