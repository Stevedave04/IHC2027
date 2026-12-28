const AWARDS = [
  ['Emerging Talent', 'Recognises promise early in practice through sound judgement, learning from feedback and putting new skills to use.'],
  ['Community Champion', 'Recognises someone who helps others participate, build relationships and find opportunities they might otherwise have missed.'],
  ['Innovation and Advancement', 'Recognises an original idea or a thoughtful adaptation that addresses a clear need and shows evidence of improvement.'],
  ['Excellence in Hypnotherapy Education', 'Recognises effective teaching and mentorship through what learners can do confidently, competently and ethically after training.'],
  ['Outstanding International Contribution to Hypnotherapy', 'Recognises work that advances the profession across borders, including the organisation of international opportunities. No specific connection to Irish practice is required.'],
  ['Lifetime Achievement', 'Recognises sustained contribution and a lasting legacy over a career. One worldwide award covers both Irish and international nominees. A lifetime of work in one community can qualify.'],
];

const ELIGIBILITY = [
  ['Open worldwide', 'Anyone can put someone forward. Nominees need no previous connection with IHC, and can receive an award without attending, presenting at or buying a ticket for the conference or Gala Dinner.'],
  ['Contributions beyond practice', 'Organisers, advocates, educators, researchers and mentors can qualify where their work meets the criteria. A nominee need not be a practising hypnotherapist.'],
  ['Independent selection', 'Four independent judges choose the recipients. John Scanlon, as founder and principal organiser, is ineligible for nomination and has no vote. Public profile and speaker status carry no advantage.'],
];

export default function Awards() {
  return (
    <section className="light-section" id="awards" aria-labelledby="awards-hl">
      <div className="section-wrap">
        <div className="eyebrow reveal">IHC Awards 2027</div>
        <h2 className="awards-hl reveal" id="awards-hl">Celebrating excellence</h2>
        <p className="awards-intro reveal">
          The awards recognise what people have done to advance hypnotherapy and the difference their
          work has made to others. A contribution made quietly behind the scenes deserves the same
          consideration as one made on stage.
        </p>

        <ul className="awards-grid awards-grid-wrap" aria-label="The six IHC 2027 awards">
          {AWARDS.map(([title, body], i) => (
            <li className="award-item reveal" key={title}>
              <div className="award-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</div>
              <h3 className="award-title">{title}</h3>
              <p className="award-body">{body}</p>
            </li>
          ))}
        </ul>

        <div className="awards-elig reveal" aria-labelledby="awards-elig-hl">
          <h3 className="awards-elig-hl" id="awards-elig-hl">Eligibility and independence</h3>
          <dl className="elig-list">
            {ELIGIBILITY.map(([term, desc]) => (
              <div className="elig-item" key={term}>
                <dt className="elig-term">{term}</dt>
                <dd className="elig-desc">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
