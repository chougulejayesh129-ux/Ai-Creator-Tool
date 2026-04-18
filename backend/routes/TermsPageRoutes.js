const express = require("express");
const router = express.Router();
const TermsPage = require("../models/TermsPage");

// GET terms page data
router.get("/", async (req, res) => {
  try {
    const termsPageData = await TermsPage.findOne().sort({ createdAt: -1 });
    res.json(termsPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST terms page data
router.post("/", async (req, res) => {
  try {
    const newTermsPageData = new TermsPage(req.body);
    const savedTermsPageData = await newTermsPageData.save();
    res.status(201).json(savedTermsPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;