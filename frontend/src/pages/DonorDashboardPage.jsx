// "Donor Dashboard" tab: post surplus food, verify pickup codes, manage inventory
import React from 'react';
import PageHeader from '../components/common/PageHeader';
import DonorStats from '../components/donor/DonorStats';
import PostListingForm from '../components/donor/PostListingForm';
import PickupVerificationCard from '../components/donor/PickupVerificationCard';
import InventoryList from '../components/donor/InventoryList';

export default function DonorDashboardPage({
  listings,
  reservations,
  currentUser,
  onCreateListing,
  onCloseListing,
  onVerifyPickupCode,
}) {
  return (
    <section className="section-block">
      <div className="container">
        <PageHeader
          className="reveal-up"
          eyebrow="Partner Kitchen Portal"
          title="Food Donor Dashboard"
          subtitle="Post exact surplus dishes in under 45 seconds and verify NGO or community pickups at your counter."
        />

        <DonorStats listings={listings} />

        <div className="marketplace-split">
          <PostListingForm currentUser={currentUser} onCreateListing={onCreateListing} />

          <div style={{ display: 'grid', gap: 20 }}>
            <PickupVerificationCard
              reservations={reservations}
              onVerifyPickupCode={onVerifyPickupCode}
            />
            <InventoryList listings={listings} onCloseListing={onCloseListing} />
          </div>
        </div>
      </div>
    </section>
  );
}
