const router = require("express").Router();
const Doctor = require("../models/Doctor");

// GET /api/doctors - list all doctors
router.get("/", async (req, res) => {
  const doctors = await Doctor.find().sort({ createdAt: 1 });
  res.json(doctors);
});

// POST /api/doctors - add a new doctor (used by Admin portal)
router.post("/", async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json(doctor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
