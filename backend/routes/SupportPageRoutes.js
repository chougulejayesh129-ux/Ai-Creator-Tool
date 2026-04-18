const express = require("express");
const router = express.Router();
const SupportPage = require("../models/SupportPage");

// GET support page data
router.get("/", async (req, res) => {
  try {
    const supportPageData = await SupportPage.findOne().sort({ createdAt: -1 });
    res.json(supportPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST support page data
router.post("/", async (req, res) => {
  try {
    const newSupportPageData = new SupportPage(req.body);
    const savedSupportPageData = await newSupportPageData.save();
    res.status(201).json(savedSupportPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;