const express = require("express");
const { getOverview, getUsers } = require("../controllers/adminController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Every admin route needs a logged-in admin account
router.use(requireAuth, requireRole("admin"));

router.get("/overview", getOverview);
router.get("/users", getUsers);

module.exports = router;
