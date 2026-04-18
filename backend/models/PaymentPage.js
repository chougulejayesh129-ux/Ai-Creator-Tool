const mongoose = require("mongoose");

const paymentPlanSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  features: [
    {
      type: String,
      required: true,
    },
  ],
});

const paymentPageSchema = new mongoose.Schema(
  {
    backButtonRoute: {
      type: String,
      required: true,
    },
    periodText: {
      type: String,
      required: true,
    },
    guaranteeText: {
      type: String,
      required: true,
    },
    cardDetailsHeading: {
      type: String,
      required: true,
    },
    fullNameLabel: {
      type: String,
      required: true,
    },
    emailLabel: {
      type: String,
      required: true,
    },
    cardNumberLabel: {
      type: String,
      required: true,
    },
    expiryLabel: {
      type: String,
      required: true,
    },
    cvvLabel: {
      type: String,
      required: true,
    },
    payButtonSuffix: {
      type: String,
      required: true,
    },
    secureNote: {
      type: String,
      required: true,
    },
    plans: [paymentPlanSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("PaymentPage", paymentPageSchema);