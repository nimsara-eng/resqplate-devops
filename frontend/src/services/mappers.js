// Converts between backend data (Donation, User) and the shapes the UI components use.
import { COLOMBO_ZONES } from '../data/colomboData';
import { formatDayTime, formatTime } from '../utils/time';
import { formatMenuItems, parseMenuItems } from '../utils/menuItems';

/* Roles: backend "provider" = UI "donor" */
export const toUiRole = (role) => (role === 'provider' ? 'donor' : role || 'receiver');
export const toApiRole = (role) => (role === 'donor' ? 'provider' : 'receiver');

export const toUiUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: toUiRole(user.role),
  authenticated: true,
});

/* Categories: backend has 3, UI has 5 */
const CATEGORY_TO_API = {
  'rice-curry': 'Prepared Meals',
  'hoppers-kottu': 'Prepared Meals',
  buffet: 'Prepared Meals',
  bakery: 'Bakery',
  produce: 'Produce & Platters',
};

function categoryFromApi(category, name = '') {
  if (category === 'Bakery') return 'bakery';
  if (category === 'Produce & Platters') return 'produce';
  if (/kottu|hopper|appa|roti/i.test(name)) return 'hoppers-kottu';
  if (/buffet|banquet|biriyani|tray/i.test(name)) return 'buffet';
  return 'rice-curry';
}

const ZONE_CENTER = { x: 34, y: 42 }; // Kollupitiya, used as the "you are here" point

function zoneFor(area) {
  const key = String(area || '').toLowerCase();
  return COLOMBO_ZONES.find((z) => z.id !== 'all' && z.id.toLowerCase() === key);
}

// Backend Donation -> UI listing
export function donationToListing(d) {
  const zone = zoneFor(d.neighborhood);
  const coords = zone ? { x: zone.x, y: zone.y } : { x: 46, y: 48 };
  const distanceKm = Math.max(
    0.4,
    Math.round(Math.hypot(coords.x - ZONE_CENTER.x, coords.y - ZONE_CENTER.y) * 1.2) / 10,
  );
  const items = parseMenuItems(d.description);

  return {
    _id: d._id,
    fromApi: true,
    title: d.foodName,
    category: categoryFromApi(d.category, d.foodName),
    donorName: d.provider?.name || 'Partner Kitchen',
    donorType: 'Registered Provider',
    verifiedDonor: true,
    area: zone ? zone.id : d.neighborhood || 'Colombo',
    address: d.pickupLocation,
    distanceKm,
    totalPortions: d.quantity,
    portionsLeft: d.status === 'available' ? d.quantity : 0,
    maxPerIndividual: d.quantity,
    pickupWindowLabel: `Until ${formatTime(d.pickupDeadline)}`,
    expiresAt: d.pickupDeadline,
    preparedAt: d.createdAt ? `Posted ${formatDayTime(d.createdAt)}` : 'Recently',
    bestBefore: formatDayTime(d.pickupDeadline),
    temperature: d.storageCondition || 'Not specified',
    packaging: 'As packed by provider',
    spiceLevel: 'Ask at pickup',
    allergens: d.allergens || [],
    itemsIncluded: items.length ? items : [{ name: d.foodName, qty: `${d.quantity} portions` }],
    dietaryTags: [d.category].filter(Boolean),
    hygieneNote: d.pickupInstructions || 'Follow the provider’s pickup instructions.',
    coordinates: coords,
  };
}

// UI listing form -> backend Donation body
export function listingToDonation(p) {
  return {
    foodName: p.title,
    description: formatMenuItems(p.itemsIncluded),
    category: CATEGORY_TO_API[p.category] || 'Prepared Meals',
    quantity: Number(p.totalPortions),
    pickupLocation: p.address,
    neighborhood: p.area,
    pickupInstructions: [p.pickupWindowLabel && `Pickup ${p.pickupWindowLabel}`, p.hygieneNote]
      .filter(Boolean)
      .join(' · '),
    storageCondition: p.temperature,
    allergens: p.dietaryTags || [],
    pickupDeadline: p.expiresAt,
  };
}
