const express = require("express");
const router = express.Router();
const Footer = require("../models/Footer");

// GET footer data
router.get("/", async (req, res) => {
  try {
    const footerData = await Footer.findOne().sort({ createdAt: -1 });
    res.json(footerData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST footer data
router.post("/", async (req, res) => {
  try {
    const newFooterData = new Footer(req.body);
    const savedFooterData = await newFooterData.save();
    res.status(201).json(savedFooterData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;