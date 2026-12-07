const SAFETY_POINTS = [
  {
    icon: "🛡️",
    title: "Strict Temperature Windows",
    text: "Hot prepared items must be held above 60°C and collected promptly, or rapidly chilled below 4°C prior to posting on ResQPlate."
  },
  {
    icon: "ℹ️",
    title: "Clear Allergen Disclosure",
    text: "Kitchens must state major known allergens (gluten, dairy, nuts, shellfish). When uncertain, cross-contact warnings must be visibly communicated."
  },
  {
    icon: "✓",
    title: "Clean Food-Grade Containers",
    text: "Food must be packaged in sanitary commercial takeout containers, hotel pans, or bakery parchment. Collectors are encouraged to bring insulated cooler bags."
  }
];

export default function SafetySection() {
  return (
    <section id="safety-standards" className="resq-safety-section">
      <div className="resq-container">
        <div className="resq-safety-grid">
          <div className="resq-safety-content">
            <span className="resq-section-kicker">Responsible Practice</span>
            <h2 className="resq-section-title">
              Modest, practical food safety principles for community sharing.
            </h2>
            <p className="resq-section-desc">
              We believe in transparency and honest standards. ResQPlate connects kitchens with the community, but safe food handling requires mutual care from both donor and recipient.
            </p>

            <div className="resq-safety-disclaimer">
              <strong>Important Notice:</strong> While participating kitchens follow standard food safety codes, ResQPlate does not independently inspect individual food parcels. Recipients should visually examine items and adhere to standard reheating and chilling practices.
            </div>
          </div>

          <div className="resq-safety-box">
            {SAFETY_POINTS.map((point) => (
              <div key={point.title} className="resq-safety-point">
                <div className="resq-safety-point-icon" aria-hidden="true">{point.icon}</div>
                <div>
                  <h3 className="resq-safety-point-title">{point.title}</h3>
                  <p className="resq-safety-point-desc">{point.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
