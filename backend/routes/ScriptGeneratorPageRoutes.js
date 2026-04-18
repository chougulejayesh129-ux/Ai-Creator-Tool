const express = require("express");
const router = express.Router();
const ScriptGeneratorPage = require("../models/ScriptGeneratorPage");

// GET script generator page content
router.get("/", async (req, res) => {
  try {
    const pageData = await ScriptGeneratorPage.findOne().sort({ createdAt: -1 });
    res.json(pageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST script generator page content
router.post("/", async (req, res) => {
  try {
    const newPageData = new ScriptGeneratorPage(req.body);
    const savedPageData = await newPageData.save();
    res.status(201).json(savedPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;