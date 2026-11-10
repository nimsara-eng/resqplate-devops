const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const SIGNUP_ROLES = ["provider", "receiver"];

const toPublicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

const createToken = (user) =>
  jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });

const register = async (req, res) => {
  const { name, email, password, role } = req.body || {};

  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }

  if (password.length < 8) {
    return res.status(400).json({ message: "Password must contain at least 8 characters" });
  }

  if (role && !SIGNUP_ROLES.includes(role)) {
    return res.status(400).json({ message: "Account type must be provider or receiver" });
  }

  const existing = await User.findOne({ email: email.trim().toLowerCase() });
  if (existing) {
    return res.status(409).json({ message: "An account with this email already exists" });
  }

  const user = await User.create({
    name,
    email,
    password: await bcrypt.hash(password, 10),
    role: role || "receiver"
  });

  res.status(201).json({ token: createToken(user), user: toPublicUser(user) });
};

const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (!email?.trim() || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() });
  const passwordOk = user && (await bcrypt.compare(password, user.password));

  if (!passwordOk) {
    return res.status(401).json({ message: "Incorrect email or password" });
  }

  res.json({ token: createToken(user), user: toPublicUser(user) });
};

const me = async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(401).json({ message: "Account not found" });
  }

  res.json({ user: toPublicUser(user) });
};

module.exports = { register, login, me };
