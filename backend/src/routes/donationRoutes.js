const express = require("express");
const {
  getDonations,
  createDonation,
  reserveDonation
} = require("../controllers/donationController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

router.get("/", getDonations);
router.post("/", requireAuth, requireRole("provider"), createDonation);
router.post("/:id/reserve", requireAuth, requireRole("receiver"), reserveDonation);

module.exports = router;
