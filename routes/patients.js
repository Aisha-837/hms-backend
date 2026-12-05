const router = require("express").Router();
const Patient = require("../models/Patient");

// GET /api/patients - list all patients
router.get("/", async (req, res) => {
  const patients = await Patient.find().sort({ createdAt: -1 });
  res.json(patients);
});

// POST /api/patients - "login or register" a patient by phone number.
// If the phone already exists we return that patient, otherwise we create one.
router.post("/", async (req, res) => {
  try {
    const { name, phone } = req.body;
    if (!name || !phone) return res.status(400).json({ message: "Name and phone are required" });

    let patient = await Patient.findOne({ phone });
    if (!patient) patient = await Patient.create({ name, phone });
    res.status(201).json(patient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
