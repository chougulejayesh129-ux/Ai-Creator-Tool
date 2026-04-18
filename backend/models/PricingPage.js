const mongoose = require("mongoose");

const pricingPlanSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  period: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  features: [
    {
      type: String,
      required: true,
    },
  ],
  limitations: [
    {
      type: String,
      required: true,
    },
  ],
  buttonText: {
    type: String,
    required: true,
  },
  redirectPath: {
    type: String,
    required: true,
  },
  popular: {
    type: Boolean,
    required: true,
  },
});

const pricingPageSchema = new mongoose.Schema(
  {
    heroTitle: {
      type: String,
      required: true,
    },
    heroDescription: {
      type: String,
      required: true,
    },
    popularBadgeText: {
      type: String,
      required: true,
    },
    plans: [pricingPlanSchema],
    trialTitle: {
      type: String,
      required: true,
    },
    trialDescription: {
      type: String,
      required: true,
    },
    trialButtonText: {
      type: String,
      required: true,
    },
    trialButtonLink: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("PricingPage", pricingPageSchema);