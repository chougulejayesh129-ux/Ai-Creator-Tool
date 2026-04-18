const express = require("express");
const router = express.Router();
const Slidebar = require("../models/Slidebar");

// GET slidebar data
router.get("/", async (req, res) => {
  try {
    const slidebarData = await Slidebar.findOne().sort({ createdAt: -1 });
    res.json(slidebarData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST slidebar data
router.post("/", async (req, res) => {
  try {
    const newSlidebarData = new Slidebar(req.body);
    const savedSlidebarData = await newSlidebarData.save();
    res.status(201).json(savedSlidebarData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;