// 3-step "how it works" strip under the showcase
import React from 'react';
import { Clock, QrCode, Store } from 'lucide-react';

const STEPS = [
  {
    icon: Store,
    color: '#0B3B24',
    step: 'STEP 01 · DONORS',
    title: 'Kitchens Post Exact Menus',
    text: 'Hotels, bakeries, and shops log exact dishes, portion weights, allergens, and pickup windows.',
  },
  {
    icon: Clock,
    color: '#16A34A',
    step: 'STEP 02 · RECEIVERS',
    title: 'Inspect Food & Reserve',
    text: 'NGOs and families inspect what’s inside each pack, filter by Colombo area, and reserve portions.',
  },
  {
    icon: QrCode,
    color: '#D97706',
    step: 'STEP 03 · HANDOVER',
    title: 'Verified Code Pickup',
    text: (
      <>
        Present your <span className="mono">RQP-XXXX</span> QR pass before the window closes—zero
        waste, full accountability.
      </>
    ),
  },
];

function StepCard({ icon, color, step, title, text, delay }) {
  const Icon = icon;
  return (
    <div className="workflow-card reveal-up" style={{ '--delay': delay }}>
      <Icon size={22} color={color} style={{ flexShrink: 0, marginTop: 3 }} />
      <div>
        <span className="workflow-step-num">{step}</span>
        <h3 style={{ fontSize: 15.5, marginBottom: 4 }}>{title}</h3>
        <p style={{ fontSize: 13, color: 'var(--ink-500)' }}>{text}</p>
      </div>
    </div>
  );
}

export default function HowItWorksStrip() {
  return (
    <section className="workflow-strip" aria-label="How ResQPlate Works">
      <div className="container workflow-grid">
        {STEPS.map((s, idx) => (
          <StepCard key={s.step} {...s} delay={`${40 + idx * 60}ms`} />
        ))}
      </div>
    </section>
  );
}
