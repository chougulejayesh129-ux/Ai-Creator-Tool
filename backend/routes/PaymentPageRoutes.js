const express = require("express");
const router = express.Router();
const PaymentPage = require("../models/PaymentPage");

// GET payment page data
router.get("/", async (req, res) => {
  try {
    const paymentPageData = await PaymentPage.findOne().sort({ createdAt: -1 });
    res.json(paymentPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST payment page data
router.post("/", async (req, res) => {
  try {
    const newPaymentPageData = new PaymentPage(req.body);
    const savedPaymentPageData = await newPaymentPageData.save();
    res.status(201).json(savedPaymentPageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;