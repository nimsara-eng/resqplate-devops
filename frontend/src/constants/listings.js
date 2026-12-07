import pizzaImg from "../assets/Pizza-3007395.jpg";
import sourdoughImg from "../assets/sourdough-bread.jpg";
import pastriesImg from "../assets/french-pastries.jpg";
import harvestBowlsImg from "../assets/harvest-bowls.jpg";
import cateringPlattersImg from "../assets/catering-platters.jpg";

export const HERO_IMAGE = pizzaImg;

export const CATEGORIES = ["Prepared Meals", "Bakery", "Produce & Platters"];

export const NEIGHBORHOODS = [
  "Downtown Core",
  "Riverside Arts Quarter",
  "North Campus",
  "Greenwood District"
];

const URGENT_WINDOW_MS = 2 * 60 * 60 * 1000;

// Listings have no uploaded photo yet, so pick a matching stock image
export function getListingImage(listing) {
  const name = listing.foodName?.toLowerCase() || "";

  if (name.includes("pizza")) return pizzaImg;
  if (name.includes("croissant") || name.includes("pastr")) return pastriesImg;
  if (listing.category === "Bakery") return sourdoughImg;
  if (listing.category === "Produce & Platters") return cateringPlattersImg;
  return harvestBowlsImg;
}

export function isUrgent(listing) {
  return new Date(listing.pickupDeadline).getTime() - Date.now() <= URGENT_WINDOW_MS;
}

export function formatDeadline(value) {
  const date = new Date(value);
  const time = date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  if (date.toDateString() === today.toDateString()) return `Today by ${time}`;
  if (date.toDateString() === tomorrow.toDateString()) return `Tomorrow by ${time}`;

  return `${date.toLocaleDateString([], { month: "short", day: "numeric" })} by ${time}`;
}

// Value for <input type="datetime-local"> in the user's local time
export function toDateTimeLocal(date) {
  const offsetMs = date.getTimezoneOffset() * 60 * 1000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
}
