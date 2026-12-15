// Donor KPI row: active listings, portions claimed, waste diverted, claim speed
import React from 'react';
import { Clock, Leaf, PackageCheck, Sparkles } from 'lucide-react';
import KpiCard from '../common/KpiCard';

export default function DonorStats({ listings }) {
  const totalPosted = listings.reduce((acc, item) => acc + item.totalPortions, 0);
  const claimed = listings.reduce((acc, item) => acc + (item.totalPortions - item.portionsLeft), 0);

  return (
    <div className="kpi-grid reveal-up" style={{ '--delay': '60ms' }}>
      <KpiCard
        label="Active Listings"
        icon={<Sparkles size={16} color="#16A34A" />}
        value={listings.filter((l) => l.portionsLeft > 0).length}
        note="Live across Greater Colombo"
      />
      <KpiCard
        label="Portions Claimed"
        icon={<PackageCheck size={16} color="#16A34A" />}
        value={`${claimed} / ${totalPosted}`}
        note={
          totalPosted > 0
            ? `${Math.round((claimed / totalPosted) * 100)}% rescue rate`
            : 'Ready for posts'
        }
        noteStyle={{ color: 'var(--emerald-600)', fontWeight: 600 }}
      />
      <KpiCard
        label="Waste Diverted"
        icon={<Leaf size={16} color="#16A34A" />}
        value={`${(claimed * 0.45).toFixed(1)} kg`}
        note={`~${(claimed * 2.5).toFixed(0)} kg CO₂e prevented`}
      />
      <KpiCard
        label="Avg. Claim Speed"
        icon={<Clock size={16} color="#D97706" />}
        value="14m"
        note="From post to NGO reservation"
      />
    </div>
  );
}
