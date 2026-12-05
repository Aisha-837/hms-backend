const router = require("express").Router();
const Hospital = require("../models/Hospital");

// GET /api/hospitals - list all hospitals
router.get("/", async (req, res) => {
  const hospitals = await Hospital.find().sort({ createdAt: 1 });
  res.json(hospitals);
});

module.exports = router;
