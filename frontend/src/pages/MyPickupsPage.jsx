// "My Pickups" tab: receiver's active pickup passes and completed pickups
import React from 'react';
import { ArrowLeft, Sparkles, TicketCheck } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import EmptyState from '../components/common/EmptyState';
import PickupPassCard from '../components/reservations/PickupPassCard';
import CompletedPickupRow from '../components/reservations/CompletedPickupRow';

function MealsRescuedBadge({ meals }) {
  return (
    <div
      className="surface-card"
      style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}
    >
      <Sparkles size={18} color="#16A34A" />
      <div>
        <div className="tabular" style={{ fontWeight: 800, fontSize: 16 }}>
          {meals} Meals Rescued
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--ink-500)' }}>
          {(meals * 2.5).toFixed(1)} kg CO₂e avoided
        </div>
      </div>
    </div>
  );
}

export default function MyPickupsPage({ reservations, onMarkCollected, onBackToExplore }) {
  const active = reservations.filter((r) => r.status === 'reserved');
  const completed = reservations.filter((r) => r.status === 'collected');
  const totalMealsSaved = reservations.reduce((acc, r) => acc + Number(r.portions || 0), 0);

  return (
    <section className="section-block">
      <div className="container">
        <PageHeader
          eyebrow="Receiver Pickup Wallet"
          title="My Reserved Pickups"
          subtitle="Show your verification pass at the partner counter before the pickup window closes."
          actions={
            <>
              <MealsRescuedBadge meals={totalMealsSaved} />
              <button type="button" className="btn btn-secondary" onClick={onBackToExplore}>
                <ArrowLeft size={15} />
                <span>Browse More</span>
              </button>
            </>
          }
        />

        {active.length === 0 ? (
          <EmptyState
            icon={<TicketCheck size={36} color="#16A34A" />}
            title="No active pickup passes right now"
            message="Browse surplus meals from Colombo hotels, bakeries, and supermarkets and reserve portions in seconds."
            actionLabel="Explore Nearby Food"
            onAction={onBackToExplore}
            actionVariant="btn-primary"
            style={{ marginBottom: 28 }}
          />
        ) : (
          <div className="listings-grid" style={{ marginBottom: 32 }}>
            {active.map((res) => (
              <PickupPassCard key={res._id} reservation={res} onMarkCollected={onMarkCollected} />
            ))}
          </div>
        )}

        {completed.length > 0 && (
          <div>
            <h2 style={{ fontSize: 19, marginBottom: 14 }}>Completed Pickups</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {completed.map((res) => (
                <CompletedPickupRow key={res._id} reservation={res} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
