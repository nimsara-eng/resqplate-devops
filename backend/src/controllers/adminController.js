const User = require("../models/user");
const Donation = require("../models/donation");
const Reservation = require("../models/reservation");

const countBy = async (Model, field) => {
  const rows = await Model.aggregate([{ $group: { _id: `$${field}`, count: { $sum: 1 } } }]);
  return Object.fromEntries(rows.map((r) => [r._id, r.count]));
};

// GET /api/admin/overview  (admin only) - real numbers for the admin console
const getOverview = async (req, res) => {
  const [users, donations, reservations] = await Promise.all([
    countBy(User, "role"),
    countBy(Donation, "status"),
    countBy(Reservation, "status")
  ]);

  res.json({ users, donations, reservations });
};

// GET /api/admin/users  (admin only) - newest accounts first, without passwords
const getUsers = async (req, res) => {
  const users = await User.find({}, "name email role createdAt").sort({ createdAt: -1 }).limit(100);
  res.json(users);
};

module.exports = { getOverview, getUsers };
