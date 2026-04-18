const express = require("express");
const router = express.Router();
const PaymentOrder = require("../models/PaymentOrder");

// GET all payment orders
router.get("/", async (req, res) => {
  try {
    const orders = await PaymentOrder.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new payment order
router.post("/", async (req, res) => {
  try {
    const newOrder = new PaymentOrder(req.body);
    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;