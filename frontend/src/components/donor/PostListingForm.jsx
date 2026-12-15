// "Post Surplus Food" form on the donor dashboard
import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import FormField from '../common/FormField';
import ChipGroup from '../common/ChipGroup';
import { COLOMBO_ZONES, FOOD_CATEGORIES } from '../../data/colomboData';
import { parseMenuItems } from '../../utils/menuItems';

const DIETARY_OPTIONS = [
  'Halal Certified',
  'Vegetarian',
  '100% Vegan',
  'Hot Packed',
  'Ready to Eat',
  'NGO Bulk Friendly',
];

export default function PostListingForm({ currentUser, onCreateListing }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('rice-curry');
  const [donorName, setDonorName] = useState(
    currentUser?.role === 'donor' && currentUser?.name
      ? currentUser.name
      : 'Hilton Colombo Kitchens',
  );
  const [menuItemsInput, setMenuItemsInput] = useState(
    'Steamed Yellow Rice (250g), Fish Ambul Thiyal (120g), Tempered Dhal (90g), Pol Sambol',
  );
  const [temperature, setTemperature] = useState('Hot Held (65°C)');
  const [area, setArea] = useState('Colombo 01');
  const [address, setAddress] = useState('2 Sir Chittampalam A Gardiner Mawatha, Fort');
  const [totalPortions, setTotalPortions] = useState(25);
  const [maxPerIndividual, setMaxPerIndividual] = useState(5);
  const [pickupWindowLabel, setPickupWindowLabel] = useState('20:00 – 21:30');
  const [closesInMins, setClosesInMins] = useState(90);
  const [hygieneNote, setHygieneNote] = useState(
    'Freshly prepared today, packed in food-grade sealed containers at safe holding temperature.',
  );
  const [selectedTags, setSelectedTags] = useState(['Halal Certified', 'Hot Packed']);

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const parsedItems = parseMenuItems(menuItemsInput);

    const zoneObj = COLOMBO_ZONES.find((z) => z.id === area);
    const ok = await onCreateListing({
      title: title.trim(),
      category,
      donorName: donorName.trim(),
      donorType: 'Verified Partner Kitchen',
      area,
      address: address.trim(),
      totalPortions: Number(totalPortions),
      portionsLeft: Number(totalPortions),
      maxPerIndividual: Number(maxPerIndividual),
      pickupWindowLabel,
      preparedAt: 'Just Prepared',
      bestBefore: 'Tonight 23:00',
      temperature,
      packaging: 'Sealed Food-Grade Meal Boxes',
      itemsIncluded: parsedItems,
      expiresAt: new Date(Date.now() + Number(closesInMins) * 60 * 1000).toISOString(),
      dietaryTags: selectedTags,
      hygieneNote: hygieneNote.trim(),
      coordinates: zoneObj?.x ? { x: zoneObj.x, y: zoneObj.y } : { x: 35, y: 35 },
    });

    if (ok) setTitle('');
  };

  return (
    <form
      className="surface-card reveal-up"
      style={{ '--delay': '110ms' }}
      onSubmit={handlePostSubmit}
    >
      <div style={{ marginBottom: 18 }}>
        <h2 style={{ fontSize: 20 }}>Post Surplus Food</h2>
        <p style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 3 }}>
          List exact dishes &amp; storage state so NGOs and families know what meal is offered.
        </p>
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        <FormField label="Meal / Surplus Pack Title">
          <input
            type="text"
            className="input-field"
            placeholder="e.g., 30 Packs Yellow Rice, Fish Ambul Thiyal & Tempered Beans"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </FormField>

        <div className="form-grid-2">
          <FormField label="Donor Kitchen / Business Name">
            <input
              type="text"
              className="input-field"
              required
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
            />
          </FormField>

          <FormField label="Food Category (Sets Platter Visual)">
            <select
              className="select-field"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {FOOD_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField label="Dishes Included per Portion (comma-separated, optional weight in brackets)">
          <input
            type="text"
            className="input-field"
            placeholder="Red Rice (250g), Polos Curry (120g), Dhal, Pol Sambol"
            required
            value={menuItemsInput}
            onChange={(e) => setMenuItemsInput(e.target.value)}
          />
        </FormField>

        <div className="form-grid-2">
          <FormField label="Total Portions Available">
            <input
              type="number"
              min="1"
              max="500"
              className="input-field tabular"
              required
              value={totalPortions}
              onChange={(e) => setTotalPortions(e.target.value)}
            />
          </FormField>
          <FormField label="Holding Temperature / Freshness">
            <select
              className="select-field"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
            >
              <option value="Hot Held (65°C)">Hot Held (65°C)</option>
              <option value="Baked Today · Ambient">Baked Today · Ambient</option>
              <option value="Blast-Chilled (4°C)">Blast-Chilled (4°C)</option>
              <option value="Fresh Produce Crate">Fresh Produce Crate</option>
            </select>
          </FormField>
        </div>

        <div className="form-grid-2">
          <FormField label="Colombo Postal Zone / Suburb">
            <select className="select-field" value={area} onChange={(e) => setArea(e.target.value)}>
              {COLOMBO_ZONES.filter((z) => z.id !== 'all').map((z) => (
                <option key={z.id} value={z.id}>
                  {z.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Pickup Time Window & Expiry">
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 8 }}>
              <input
                type="text"
                className="input-field"
                placeholder="20:00 – 21:30"
                required
                value={pickupWindowLabel}
                onChange={(e) => setPickupWindowLabel(e.target.value)}
              />
              <select
                className="select-field"
                value={closesInMins}
                onChange={(e) => setClosesInMins(e.target.value)}
              >
                <option value={45}>45m left</option>
                <option value={60}>1h left</option>
                <option value={90}>1h 30m</option>
                <option value={120}>2h left</option>
              </select>
            </div>
          </FormField>
        </div>

        <div className="form-grid-2">
          <FormField label="Exact Pickup Address & Service Bay">
            <input
              type="text"
              className="input-field"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </FormField>
          <FormField label="Max Portions per Individual">
            <input
              type="number"
              min="1"
              max="50"
              className="input-field tabular"
              required
              value={maxPerIndividual}
              onChange={(e) => setMaxPerIndividual(e.target.value)}
            />
          </FormField>
        </div>

        <FormField label="Dietary & Packaging Tags">
          <ChipGroup
            options={DIETARY_OPTIONS}
            value={selectedTags}
            onChange={setSelectedTags}
            multiple
            className=""
            style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}
          />
        </FormField>

        <FormField label="Food Safety & Storage Note">
          <textarea
            rows={2}
            className="textarea-field"
            value={hygieneNote}
            onChange={(e) => setHygieneNote(e.target.value)}
          />
        </FormField>

        <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: 4 }}>
          <PlusCircle size={18} />
          <span>Publish Surplus Listing Now</span>
        </button>
      </div>
    </form>
  );
}
