const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, default: "" },
    timings: { type: String, default: "" },
    services: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hospital", hospitalSchema);
