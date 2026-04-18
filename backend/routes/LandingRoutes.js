const express = require("express");
const router = express.Router();
const Landing = require("../models/Landing");

// GET landing data
router.get("/", async (req, res) => {
  try {
    const landingData = await Landing.findOne();
    res.json(landingData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST landing data
router.post("/", async (req, res) => {
  try {
    const newLandingData = new Landing(req.body);
    const savedLandingData = await newLandingData.save();
    res.status(201).json(savedLandingData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;