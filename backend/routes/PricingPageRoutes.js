const express = require("express");
const router = express.Router();
const PricingPage = require("../models/PricingPage");

// GET pricing page data
router.get("/", async (req, res) => {
  try {
    const pricingPageData = await PricingPage.findOne().sort({ createdAt: -1 });
    res.json(pricingPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST pricing page data
router.post("/", async (req, res) => {
  try {
    const newPricingPageData = new PricingPage(req.body);
    const savedPricingPageData = await newPricingPageData.save();
    res.status(201).json(savedPricingPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;