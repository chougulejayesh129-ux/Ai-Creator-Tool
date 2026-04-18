const express = require("express");
const router = express.Router();
const FeaturePage = require("../models/FeaturePage");

// GET feature page data
router.get("/", async (req, res) => {
  try {
    const featurePageData = await FeaturePage.findOne().sort({ createdAt: -1 });
    res.json(featurePageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST feature page data
router.post("/", async (req, res) => {
  try {
    const newFeaturePageData = new FeaturePage(req.body);
    const savedFeaturePageData = await newFeaturePageData.save();
    res.status(201).json(savedFeaturePageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;