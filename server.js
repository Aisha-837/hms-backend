// Saylani Medical and Healthcare - Express API
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Allow the frontend (any origin) to call this API, and read JSON bodies
app.use(cors(
  {origin: process.env.CLIENT_URL,}
));
app.use(express.json());

// Connect to MongoDB Atlas. On Vercel each request may start a fresh
// function, so we only connect if there is no active connection yet.
async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
}

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ message: "Database connection failed", error: err.message });
  }
});

// Health check
app.get("/", (req, res) => res.json({ message: "Saylani Medical and Healthcare API is running" }));

// API routes
app.use("/api/doctors", require("./routes/doctors"));
app.use("/api/hospitals", require("./routes/hospitals"));
app.use("/api/appointments", require("./routes/appointments"));
app.use("/api/patients", require("./routes/patients"));

// Run a local server only when started with "node server.js" (not on Vercel)
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app;
