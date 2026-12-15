// "Admin" tab: partner verification queue, zone supply chart, platform stats
import React, { useState } from 'react';
import { Building2, MapPin, Server, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import KpiCard from '../components/common/KpiCard';
import VerificationQueue from '../components/admin/VerificationQueue';
import ZoneSupplyChart from '../components/admin/ZoneSupplyChart';
import StackStatusCard from '../components/admin/StackStatusCard';
import { ADMIN_VERIFICATIONS } from '../data/colomboData';

export default function AdminConsolePage({ listings, reservations }) {
  const [queue, setQueue] = useState(ADMIN_VERIFICATIONS);

  const handleDecision = (id, nextStatus) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)),
    );
  };

  return (
    <section className="section-block">
      <div className="container">
        <PageHeader
          eyebrow="Platform Governance & Trust"
          title="Colombo Operations & Admin Console"
          subtitle="Verify Sri Lankan NGO & donor credentials, balance neighborhood meal supply, and monitor platform health."
        />

        <div className="kpi-grid">
          <KpiCard
            label="Pending Verifications"
            icon={<ShieldCheck size={16} color="#D97706" />}
            value={queue.filter((q) => q.status === 'pending').length}
            note="BRN & NGO Secretariat checks"
          />
          <KpiCard
            label="Verified Partners"
            icon={<Building2 size={16} color="#16A34A" />}
            value="68"
            note="41 Donors · 27 NGOs"
            noteStyle={{ color: 'var(--emerald-600)', fontWeight: 600 }}
          />
          <KpiCard
            label="Active Surplus Pools"
            icon={<MapPin size={16} color="#16A34A" />}
            value={listings.length}
            note={`${reservations.length} reservations tracked`}
          />
          <KpiCard
            label="Cluster Health"
            icon={<Server size={16} color="#16A34A" />}
            value="99.94% Uptime"
            valueStyle={{ fontSize: 22 }}
            note="Azure Korea Central · MongoDB 8"
            noteClassName="mono"
            noteStyle={{ fontSize: 11, color: 'var(--emerald-600)', marginTop: 6 }}
          />
        </div>

        <div className="marketplace-split">
          <VerificationQueue queue={queue} onDecision={handleDecision} />
          <div style={{ display: 'grid', gap: 18 }}>
            <ZoneSupplyChart />
            <StackStatusCard />
          </div>
        </div>
      </div>
    </section>
  );
}
