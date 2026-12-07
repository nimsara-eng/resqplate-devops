const mongoose = require("mongoose");

const CATEGORIES = ["Prepared Meals", "Bakery", "Produce & Platters"];

const donationSchema = new mongoose.Schema(
  {
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    foodName: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    category: {
      type: String,
      enum: CATEGORIES,
      default: "Prepared Meals"
    },

    // Estimated number of portions / servings
    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    pickupLocation: {
      type: String,
      required: true,
      trim: true
    },

    neighborhood: {
      type: String,
      trim: true
    },

    pickupInstructions: {
      type: String,
      trim: true
    },

    storageCondition: {
      type: String,
      trim: true
    },

    allergens: {
      type: [String],
      default: []
    },

    pickupDeadline: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ["available", "reserved", "collected", "expired"],
      default: "available"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Donation", donationSchema);
module.exports.CATEGORIES = CATEGORIES;
