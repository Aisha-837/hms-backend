const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    qualification: { type: String, default: "" },
    specialty: { type: String, default: "" },
    hospital: { type: String, default: "" }, // hospital / clinic name
    address: { type: String, default: "" },
    availability: { type: String, default: "" }, // e.g. "Tue & Thu 10AM-11AM"
    phone: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
