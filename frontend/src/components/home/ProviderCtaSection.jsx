const PERKS = [
  "Reduce commercial disposal and dumpster fees",
  "Support local student pantries and shelters",
  "Support responsible community food sharing",
  "Zero commission or subscription costs"
];

export default function ProviderCtaSection({ onOfferFood, onOpenAuth }) {
  return (
    <section id="provider-hub" className="resq-cta-section">
      <div className="resq-container">
        <div className="resq-cta-card">
          <div>
            <h2 className="resq-cta-title">
              Operate a kitchen, bakery, or catering service?
            </h2>
            <p className="resq-cta-text">
              Turn unsold evening baguettes, surplus event platters, and prep overruns into verified goodwill. Join our pilot network of ethical food businesses.
            </p>
            <div className="resq-cta-actions">
              <button type="button" className="resq-btn-saffron" onClick={onOfferFood}>
                List Surplus Food
              </button>
              <button
                type="button"
                className="resq-btn-outline resq-btn-outline--light"
                onClick={onOpenAuth}
              >
                Register Your Kitchen
              </button>
            </div>
          </div>

          <ul className="resq-cta-perks">
            {PERKS.map((perk) => (
              <li key={perk} className="resq-cta-perk-item">
                <span>✓ {perk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
