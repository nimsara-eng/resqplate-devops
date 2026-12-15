// "Admin" tab (admin accounts only): partner verification queue, zone supply chart, platform stats
import React, { useEffect, useState } from 'react';
import { Building2, MapPin, Server, ShieldCheck } from 'lucide-react';
import Alert from '../components/common/Alert';
import PageHeader from '../components/common/PageHeader';
import KpiCard from '../components/common/KpiCard';
import VerificationQueue from '../components/admin/VerificationQueue';
import ZoneSupplyChart from '../components/admin/ZoneSupplyChart';
import StackStatusCard from '../components/admin/StackStatusCard';
import { ADMIN_VERIFICATIONS } from '../data/colomboData';
import { resqplateApi } from '../services/resqplateApi';

const sum = (counts = {}) => Object.values(counts).reduce((a, b) => a + b, 0);

export default function AdminConsolePage({ listings, reservations }) {
  const [queue, setQueue] = useState(ADMIN_VERIFICATIONS);
  const [overview, setOverview] = useState(null);
  const [error, setError] = useState('');

  // Real platform numbers from the admin-only API
  useEffect(() => {
    let mounted = true;
    resqplateApi
      .getAdminOverview()
      .then((data) => mounted && setOverview(data))
      .catch((err) => mounted && setError(err.message));
    return () => {
      mounted = false;
    };
  }, []);

  const users = overview?.users || {};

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

        <Alert tone="error" style={{ marginBottom: 16 }}>
          {error && `Could not load admin data: ${error}`}
        </Alert>

        <div className="kpi-grid">
          <KpiCard
            label="Pending Verifications"
            icon={<ShieldCheck size={16} color="#D97706" />}
            value={queue.filter((q) => q.status === 'pending').length}
            note="BRN & NGO Secretariat checks"
          />
          <KpiCard
            label="Registered Accounts"
            icon={<Building2 size={16} color="#16A34A" />}
            value={overview ? sum(users) : '–'}
            note={`${users.provider || 0} Donors · ${users.receiver || 0} Receivers · ${users.admin || 0} Admins`}
            noteStyle={{ color: 'var(--emerald-600)', fontWeight: 600 }}
          />
          <KpiCard
            label="Active Surplus Pools"
            icon={<MapPin size={16} color="#16A34A" />}
            value={overview ? overview.donations.available || 0 : listings.length}
            note={`${overview ? sum(overview.reservations) : reservations.length} reservations tracked`}
          />
          <KpiCard
            label="Cluster Health"
            icon={<Server size={16} color="#16A34A" />}
            value="99.94% Uptime"
            valueStyle={{ fontSize: 22 }}
            note="Azure Korea Central · MongoDB 8"
            noteClassName="mono"
            noteStyle={{
              fontSize: 11,
              color: 'var(--emerald-600)',
              marginTop: 6,
            }}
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
