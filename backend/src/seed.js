// Adds demo food listings so the site is not empty.
// Run inside Docker: docker compose exec backend node src/seed.js
// Safe to run more than once: it only adds listings when none are available.

const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/user");
const Donation = require("./models/donation");

dotenv.config();

const hoursFromNow = (hours) => new Date(Date.now() + hours * 60 * 60 * 1000);

const SAMPLE_DONATIONS = [
  {
    foodName: "Artisanal Margherita & Garden Veggie Pizzas",
    description: "6 whole 12\" pies",
    category: "Prepared Meals",
    quantity: 24,
    pickupLocation: "412 West Elm Street",
    neighborhood: "Downtown Core",
    pickupInstructions: "Enter through the side staff entrance on Elm Alley. Ask for the kitchen shift lead.",
    storageCondition: "Kept hot in commercial warming cabinets.",
    allergens: ["Dairy", "Wheat/Gluten"],
    hours: 1.5
  },
  {
    foodName: "Morning Sourdough Batards & Country Baguettes",
    description: "14 sourdough loaves & 10 baguettes",
    category: "Bakery",
    quantity: 36,
    pickupLocation: "88 Artisan Way",
    neighborhood: "Riverside Arts Quarter",
    pickupInstructions: "Front counter pickup.",
    storageCondition: "Baked fresh today. Stored dry in parchment bags.",
    allergens: ["Wheat/Gluten"],
    hours: 5
  },
  {
    foodName: "Croissants & Pain au Chocolat",
    description: "22 individually baked pastries",
    category: "Bakery",
    quantity: 22,
    pickupLocation: "204 University Blvd",
    neighborhood: "North Campus",
    pickupInstructions: "Front counter. Show your ResQPlate pickup code.",
    storageCondition: "Boxed in bakery cartons, room temperature.",
    allergens: ["Dairy", "Eggs", "Wheat/Gluten", "Traces of Almonds"],
    hours: 1
  },
  {
    foodName: "Roasted Harvest Grain & Sweet Potato Bowls",
    description: "12 meal boxes (quinoa, roasted greens, tahini)",
    category: "Prepared Meals",
    quantity: 12,
    pickupLocation: "1540 Market Square",
    neighborhood: "Downtown Core",
    pickupInstructions: "Delivery staging counter near the rear parking lot.",
    storageCondition: "Refrigerated at 3.5°C in sealed containers.",
    allergens: ["Sesame"],
    hours: 6
  },
  {
    foodName: "Mediterranean Mezze & Falafel Platters",
    description: "4 large hotel pans (hummus, tabbouleh, falafel)",
    category: "Produce & Platters",
    quantity: 40,
    pickupLocation: "720 Summit Center Way",
    neighborhood: "Greenwood District",
    pickupInstructions: "Loading Dock C. Security will check collector ID.",
    storageCondition: "Chilled pans in insulated carriers.",
    allergens: ["Sesame", "Chickpeas"],
    hours: 1.75
  }
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const available = await Donation.countDocuments({
    status: "available",
    pickupDeadline: { $gt: new Date() }
  });

  if (available > 0) {
    console.log(`${available} listings already available, nothing added.`);
    return;
  }

  // Demo provider that owns the sample listings (random password, not meant for login)
  let provider = await User.findOne({ email: "demo-provider@resqplate.local" });
  if (!provider) {
    provider = await User.create({
      name: "ResQPlate Demo Kitchens",
      email: "demo-provider@resqplate.local",
      password: await bcrypt.hash(crypto.randomBytes(24).toString("hex"), 10),
      role: "provider"
    });
  }

  await Donation.insertMany(
    SAMPLE_DONATIONS.map(({ hours, ...donation }) => ({
      ...donation,
      provider: provider._id,
      pickupDeadline: hoursFromNow(hours)
    }))
  );

  console.log(`Added ${SAMPLE_DONATIONS.length} demo listings.`);
};

seed()
  .catch((error) => {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
