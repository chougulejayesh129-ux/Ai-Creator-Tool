const express = require("express");
const router = express.Router();
const AuthPage = require("../models/AuthPage");

// GET auth page content
router.get("/", async (req, res) => {
  try {
    const authPageData = await AuthPage.findOne().sort({ createdAt: -1 });
    res.json(authPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST auth page content
router.post("/", async (req, res) => {
  try {
    const newAuthPageData = new AuthPage(req.body);
    const savedAuthPageData = await newAuthPageData.save();
    res.status(201).json(savedAuthPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;