const express = require("express"); //use to create server and API endpoints
const mongoose = require("mongoose"); //used to close the database connection on shutdown
const connectDB = require("./config/db"); //use to connect to the database
const cors = require("cors"); //helps frontend communicate with backend without any issues

const dotenv = require("dotenv");

const authRoutes = require("./routes/authRoutes");
const donationRoutes = require("./routes/donationRoutes");
const adminRoutes = require("./routes/adminRoutes");
const seedAdmin = require("./utils/seedAdmin");

dotenv.config(); //load environment variables from .env file

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is not set. Add it to the backend env file (see .env.container.example).");
  process.exit(1);
}

connectDB() //connect to the database
  .then(seedAdmin) //create the admin account from ADMIN_EMAIL / ADMIN_PASSWORD
  .catch((err) => console.error("Admin setup failed:", err.message));

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "ResQPlate API is running"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/admin", adminRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});

// Error handler: Express 5 forwards errors from async route handlers here
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ message: "Some fields are missing or invalid" });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body is not valid JSON" });
  }

  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Graceful shutdown: when Docker stops the container it sends SIGTERM.
// Stop accepting new requests, finish current ones, close MongoDB, then exit with code 0.
const shutdown = (signal) => {
  console.log(`${signal} received, shutting down gracefully...`);

  server.close(async () => {
    await mongoose.connection.close();
    console.log("HTTP server and MongoDB connection closed");
    process.exit(0);
  });

  // Safety net: if shutdown takes longer than 8 seconds, force exit
  setTimeout(() => {
    console.error("Shutdown took too long, forcing exit");
    process.exit(1);
  }, 8000).unref();
};

process.on("SIGTERM", () => shutdown("SIGTERM")); // sent by docker stop
process.on("SIGINT", () => shutdown("SIGINT"));   // sent by Ctrl + C
