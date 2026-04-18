const express = require("express");
const router = express.Router();
const Header = require("../models/Header");

// GET header data
router.get("/", async (req, res) => {
  try {
    const headerData = await Header.findOne().sort({ createdAt: -1 });
    res.json(headerData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST header data
router.post("/", async (req, res) => {
  try {
    const newHeaderData = new Header(req.body);
    const savedHeaderData = await newHeaderData.save();
    res.status(201).json(savedHeaderData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;