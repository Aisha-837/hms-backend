const router = require("express").Router();
const Appointment = require("../models/Appointment");

// GET /api/appointments - list appointments
// Optional filters: ?patient=<id>  or  ?doctor=<id>
router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.patient) filter.patient = req.query.patient;
  if (req.query.doctor) filter.doctor = req.query.doctor;

  const appointments = await Appointment.find(filter)
    .populate("doctor", "name specialty hospital")
    .sort({ date: 1, time: 1 });
  res.json(appointments);
});

// POST /api/appointments - book a new appointment
router.post("/", async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH /api/appointments/:id - doctor updates the status
router.patch("/:id", async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: "Appointment not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
