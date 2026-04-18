const mongoose = require("mongoose");

const aboutCardSchema = new mongoose.Schema({
  icon: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const aboutImageSchema = new mongoose.Schema({
  src: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    required: true,
  },
});

const landingSchema = new mongoose.Schema(
  {
    heroTitle: {
      type: String,
      required: true,
    },
    heroDescription: {
      type: String,
      required: true,
    },
    primaryButtonText: {
      type: String,
      required: true,
    },
    primaryButtonLink: {
      type: String,
      required: true,
    },
    secondaryButtonText: {
      type: String,
      required: true,
    },
    secondaryButtonLink: {
      type: String,
      required: true,
    },
    demoTitle: {
      type: String,
      required: true,
    },
    demoDescription: {
      type: String,
      required: true,
    },
    demoButtonText: {
      type: String,
      required: true,
    },
    demoVideoLink: {
      type: String,
      required: true,
    },

    aboutHeading: {
      type: String,
      required: true,
    },
    aboutDescription: {
      type: String,
      required: true,
    },
    aboutCards: [aboutCardSchema],
    aboutImages: [aboutImageSchema],
    aboutTagline: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Landing", landingSchema);