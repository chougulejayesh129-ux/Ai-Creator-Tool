const mongoose = require("mongoose");

const termsSectionSchema = new mongoose.Schema({
  sectionNumber: {
    type: String,
    required: true,
  },
  heading: {
    type: String,
    required: true,
  },
  paragraphs: [
    {
      type: String,
    },
  ],
  listItems: [
    {
      type: String,
    },
  ],
  note: {
    type: String,
    default: "",
  },
});

const termsPageSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
    },
    websiteUrl: {
      type: String,
      required: true,
    },
    contactEmail: {
      type: String,
      required: true,
    },
    pageTitle: {
      type: String,
      required: true,
    },
    pageSubtitle: {
      type: String,
      required: true,
    },
    lastUpdated: {
      type: String,
      required: true,
    },
    sections: [termsSectionSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("TermsPage", termsPageSchema);