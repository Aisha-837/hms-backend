// Run with: npm run seed
// Clears doctors + hospitals and inserts the real Saylani data.
require("dotenv").config();
const mongoose = require("mongoose");
const Doctor = require("./models/Doctor");
const Hospital = require("./models/Hospital");

const hospitals = [
  {
    name: "Saylani Medical & Diagnostic Centre",
    address: "A-25, 3rd Floor Masjid-e-Saylani, Bahadurabad Chowrangi, Karachi",
    phone: "0317-3177331",
    services: ["Orthopedic", "X-ray", "Ultrasound", "Diagnostics"],
  },
  {
    name: "Saylani Welfare Trust Civil Hospital Branch",
    address: "Near Chand Bibi Rd, Deli Colony, Karachi",
    phone: "0317-2693527",
    timings: "Open 24 hours",
    services: ["Emergency", "General Care"],
  },
  {
    name: "Saylani Medical Mother and Child Johar",
    address: "Block 19, Gulistan-e-Johar, Karachi",
    services: ["Dentist", "Physio", "Gynecologist", "Lab"],
  },
  {
    name: "Saylani Dental Female Clinic Gulshan-e-Iqbal",
    address: "Block 13-C, Gulshan-e-Iqbal, Karachi",
    timings: "Mon-Sat 9AM-8PM",
    services: ["Dental"],
  },
];

const doctors = [
  {
    name: "Prof. Dr. Shahid Ilyas",
    qualification: "MBBS, FRCS Surgery",
    specialty: "Orthopedic Surgeon",
    hospital: "Saylani Medical & Diagnostic Centre",
    address: "Bahadurabad Chowrangi, Karachi",
    availability: "Tue & Thu 10AM-11AM",
    phone: "0317-3177331",
  },
  {
    name: "Dr. Sheza Ahmed",
    qualification: "BDS",
    specialty: "Dentist",
    hospital: "Saylani Bahadurabad",
    address: "Bahadurabad, Karachi",
  },
  {
    name: "Dr. Rao Safeer",
    qualification: "Dental",
    specialty: "Dentist",
    hospital: "Saylani Dental Female Clinic",
    address: "Block 13-C, Gulshan-e-Iqbal, Karachi",
    availability: "Mon-Sat 9AM-8PM",
  },
  {
    name: "Dr. Rafia Javed",
    qualification: "Dental",
    specialty: "Dentist",
    hospital: "Saylani Manzoor Colony",
    address: "Manzoor Colony, Karachi",
  },
  {
    name: "Dr. Samra Ahmed",
    specialty: "Mother & Child Care",
    hospital: "Saylani Medical Mother and Child",
    address: "Karachi",
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Doctor.deleteMany();
  await Hospital.deleteMany();
  await Hospital.insertMany(hospitals);
  await Doctor.insertMany(doctors);
  console.log("Seeded 4 hospitals and 5 doctors");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
