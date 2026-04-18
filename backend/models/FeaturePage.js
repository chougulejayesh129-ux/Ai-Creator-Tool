const mongoose = require("mongoose");

const featureItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  premium: {
    type: Boolean,
    required: true,
  },
});

const featurePageSchema = new mongoose.Schema(
  {
    heroTitlePart1: {
      type: String,
      required: true,
    },
    heroTitleHighlight1: {
      type: String,
      required: true,
    },
    heroTitlePart2: {
      type: String,
      required: true,
    },
    heroTitleHighlight2: {
      type: String,
      required: true,
    },
    heroDescription: {
      type: String,
      required: true,
    },
    features: [featureItemSchema],
    premiumBadgeText: {
      type: String,
      required: true,
    },
    premiumButtonText: {
      type: String,
      required: true,
    },
    premiumButtonRoute: {
      type: String,
      required: true,
    },
    ctaTitle: {
      type: String,
      required: true,
    },
    ctaDescription: {
      type: String,
      required: true,
    },
    ctaButtonText: {
      type: String,
      required: true,
    },
    ctaButtonRoute: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("FeaturePage", featurePageSchema);