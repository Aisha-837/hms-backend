const mongoose = require("mongoose");

// A patient is identified by name + phone (simple login, no password)
const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);
