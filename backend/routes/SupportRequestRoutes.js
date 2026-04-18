const express = require("express");
const router = express.Router();
const SupportRequest = require("../models/SupportRequest");

// GET all support requests
router.get("/", async (req, res) => {
  try {
    const requests = await SupportRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST support request
router.post("/", async (req, res) => {
  try {
    const newRequest = new SupportRequest(req.body);
    const savedRequest = await newRequest.save();
    res.status(201).json(savedRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;