const bcrypt = require("bcryptjs");
const User = require("../models/user");

// Creates (or updates) the admin account from ADMIN_EMAIL / ADMIN_PASSWORD.
// Public signup can never create an admin, so this is the only way to get one.
// If the variables are not set, no admin account is created.
const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD not set: skipping admin account");
    return;
  }

  if (password.length < 12) {
    console.error("ADMIN_PASSWORD must contain at least 12 characters: skipping admin account");
    return;
  }

  const hash = await bcrypt.hash(password, 10);
  await User.findOneAndUpdate(
    { email },
    { $set: { password: hash, role: "admin" }, $setOnInsert: { name: "ResQPlate Admin", email } },
    { upsert: true }
  );

  console.log(`Admin account ready: ${email}`);
};

module.exports = seedAdmin;
