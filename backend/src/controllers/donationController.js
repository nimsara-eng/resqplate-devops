const mongoose = require("mongoose");
const Donation = require("../models/donation");
const Reservation = require("../models/reservation");

// Available donations whose pickup deadline has not passed yet
const getDonations = async (req, res) => {
  const donations = await Donation.find({
    status: "available",
    pickupDeadline: { $gt: new Date() }
  })
    .sort({ pickupDeadline: 1 })
    .populate("provider", "name");

  res.status(200).json(donations);
};

const createDonation = async (req, res) => {
  const {
    foodName,
    description,
    category,
    quantity,
    pickupLocation,
    neighborhood,
    pickupInstructions,
    storageCondition,
    allergens,
    pickupDeadline
  } = req.body || {};

  const deadline = new Date(pickupDeadline);
  if (Number.isNaN(deadline.getTime()) || deadline <= new Date()) {
    return res.status(400).json({ message: "Pickup deadline must be a future date and time" });
  }

  const donation = await Donation.create({
    provider: req.user.id,
    foodName,
    description,
    category,
    quantity,
    pickupLocation,
    neighborhood,
    pickupInstructions,
    storageCondition,
    allergens: Array.isArray(allergens) ? allergens : [],
    pickupDeadline: deadline
  });

  await donation.populate("provider", "name");
  res.status(201).json(donation);
};

const reserveDonation = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ message: "Donation not found" });
  }

  // Atomic update so two people cannot reserve the same donation
  const donation = await Donation.findOneAndUpdate(
    { _id: id, status: "available", pickupDeadline: { $gt: new Date() } },
    { status: "reserved" },
    { new: true }
  ).populate("provider", "name");

  if (!donation) {
    return res.status(409).json({ message: "This donation is no longer available" });
  }

  const reservation = await Reservation.create({
    donation: donation._id,
    receiver: req.user.id
  });

  res.status(201).json({
    reservation: {
      id: reservation._id,
      code: `RESQ-${reservation._id.toString().slice(-6).toUpperCase()}`,
      status: reservation.status
    },
    donation
  });
};

module.exports = {
  getDonations,
  createDonation,
  reserveDonation
};
