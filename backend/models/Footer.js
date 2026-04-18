const mongoose = require("mongoose");

const footerLinkSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  path: {
    type: String,
    default: "",
  },
  scrollToId: {
    type: String,
    default: "",
  },
});

const footerSectionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  links: [footerLinkSchema],
});

const socialIconSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  viewBox: {
    type: String,
    required: true,
  },
  svgPath: {
    type: String,
    required: true,
  },
});

const footerSchema = new mongoose.Schema(
  {
    brandTitle: {
      type: String,
      required: true,
    },
    brandDescription: {
      type: String,
      required: true,
    },
    footerSections: [footerSectionSchema],
    socialIcons: [socialIconSchema],
    madeBy: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Footer", footerSchema);