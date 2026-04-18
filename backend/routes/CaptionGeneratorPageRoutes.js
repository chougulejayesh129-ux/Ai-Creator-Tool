const express = require("express");
const router = express.Router();
const CaptionGeneratorPage = require("../models/CaptionGeneratorPage");

// GET caption generator page content
router.get("/", async (req, res) => {
  try {
    const pageData = await CaptionGeneratorPage.findOne().sort({ createdAt: -1 });
    res.json(pageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST caption generator page content
router.post("/", async (req, res) => {
  try {
    const newPageData = new CaptionGeneratorPage(req.body);
    const savedPageData = await newPageData.save();
    res.status(201).json(savedPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;