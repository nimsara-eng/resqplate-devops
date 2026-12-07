const IMPACT_STATS = [
  { value: "1,420+", label: "Meals Rescued", sub: "Redirected from waste" },
  { value: "840 kg", label: "CO₂e Prevented", sub: "Landfill diversion estimate" },
  { value: "28", label: "Local Kitchens", sub: "Bakeries, caterers & diners" },
  { value: "100%", label: "Free Direct Pickup", sub: "No collector fees ever" }
];

export default function ImpactSection() {
  return (
    <section id="community-impact" className="resq-impact-section">
      <div className="resq-container">
        <div className="resq-impact-header">
          <span className="resq-impact-kicker">Collective Conservation</span>
          <h2 className="resq-impact-title">
            Transforming surplus into community nourishment.
          </h2>
          <p className="resq-impact-desc">
            When fresh food is redirected from disposal to neighbors, we prevent wasted water, soil nutrients, and methane emissions while supporting local resilience.
          </p>
        </div>

        <div className="resq-impact-grid">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="resq-impact-card">
              <span className="resq-impact-num">{stat.value}</span>
              <span className="resq-impact-label">{stat.label}</span>
              <span className="resq-impact-sub">{stat.sub}</span>
            </div>
          ))}
        </div>

        <p className="resq-impact-notice">
          * Note: Metrics reflect illustrative pilot benchmarks modeled for the academic demonstration.
        </p>
      </div>
    </section>
  );
}
