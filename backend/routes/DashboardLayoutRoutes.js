const express = require("express");
const router = express.Router();
const DashboardLayout = require("../models/DashboardLayout");

// GET dashboard layout data
router.get("/", async (req, res) => {
  try {
    const dashboardLayoutData = await DashboardLayout.findOne().sort({ createdAt: -1 });
    res.json(dashboardLayoutData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST dashboard layout data
router.post("/", async (req, res) => {
  try {
    const newDashboardLayoutData = new DashboardLayout(req.body);
    const savedDashboardLayoutData = await newDashboardLayoutData.save();
    res.status(201).json(savedDashboardLayoutData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;