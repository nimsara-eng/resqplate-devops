import { useState } from "react";

const STEPS = {
  collectors: [
    {
      title: "Discover Nearby Surplus",
      text: "Browse real-time listings of surplus meals, artisan bread, and fresh produce posted by licensed neighborhood kitchens before closing.",
      tag: "Filter by neighborhood & dietary details"
    },
    {
      title: "Claim a Collection Slot",
      text: "Reserve the quantity your organization or household can responsibly utilize, generating a verified digital pickup pass with collection window instructions.",
      tag: "Zero payment · 100% free food rescue"
    },
    {
      title: "Direct On-Site Pickup",
      text: "Walk or drive to the kitchen's designated pickup counter or loading entrance during the specified window, present your pass, and pack your boxes.",
      tag: "Direct handover · Safe & courteous"
    }
  ],
  providers: [
    {
      title: "Post Surplus in 60 Seconds",
      text: "At the end of service or prep shift, log remaining prepared trays, pastries, or bread with quantity, storage temperature, and collection deadline.",
      tag: "Quick mobile or desktop entry"
    },
    {
      title: "Community Collectors Reserve",
      text: "Registered charities, shelters, student pantries, and verified neighbors see your listing and reserve it with a pickup code.",
      tag: "Pre-screened community collectors"
    },
    {
      title: "Fast Kitchen Door Handoff",
      text: "The collector arrives before your closing deadline with containers. You verify their code, hand over the food, and log the donation impact.",
      tag: "Zero disruption to commercial kitchen flow"
    }
  ]
};

export default function HowItWorksSection() {
  const [audience, setAudience] = useState("collectors");

  return (
    <section id="how-it-works" className="resq-how-section">
      <div className="resq-container">
        <div className="resq-section-header">
          <span className="resq-section-kicker">Simple 3-Step Pickup Model</span>
          <h2 className="resq-section-title">
            Direct pickup and handover. No middlemen or delivery waste.
          </h2>
          <p className="resq-section-desc">
            ResQPlate is a community-powered logistics bridge. We empower local food businesses to publish safe surplus portions so nearby charities and individuals can collect them directly.
          </p>

          <div className="resq-how-tabs" role="group" aria-label="Choose who the steps are for">
            <button
              type="button"
              onClick={() => setAudience("collectors")}
              className={`resq-tab-btn ${audience === "collectors" ? "active" : ""}`}
              aria-pressed={audience === "collectors"}
            >
              For Community Collectors
            </button>
            <button
              type="button"
              onClick={() => setAudience("providers")}
              className={`resq-tab-btn ${audience === "providers" ? "active" : ""}`}
              aria-pressed={audience === "providers"}
            >
              For Kitchen Providers
            </button>
          </div>
        </div>

        <div className="resq-how-grid">
          {STEPS[audience].map((step, index) => (
            <div key={step.title} className="resq-step-card">
              <span className="resq-step-number">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="resq-step-title">{step.title}</h3>
              <p className="resq-step-text">{step.text}</p>
              <div className="resq-step-tag">{step.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
