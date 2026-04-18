const mongoose = require("mongoose");

const faqItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
});

const supportPageSchema = new mongoose.Schema(
  {
    heroTitle: {
      type: String,
      required: true,
    },
    heroDescription: {
      type: String,
      required: true,
    },
    searchPlaceholder: {
      type: String,
      required: true,
    },
    commonSearches: [
      {
        type: String,
        required: true,
      },
    ],
    faqs: [faqItemSchema],
    contactHeading: {
      type: String,
      required: true,
    },
    contactDescription: {
      type: String,
      required: true,
    },
    issueCategories: [
      {
        type: String,
        required: true,
      },
    ],
    namePlaceholder: {
      type: String,
      required: true,
    },
    emailPlaceholder: {
      type: String,
      required: true,
    },
    categoryPlaceholder: {
      type: String,
      required: true,
    },
    messagePlaceholder: {
      type: String,
      required: true,
    },
    fileUploadLabel: {
      type: String,
      required: true,
    },
    chooseFileText: {
      type: String,
      required: true,
    },
    submitButtonText: {
      type: String,
      required: true,
    },
    submittingButtonText: {
      type: String,
      required: true,
    },
    responseNote: {
      type: String,
      required: true,
    },
    successTitle: {
      type: String,
      required: true,
    },
    successMessage: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("SupportPage", supportPageSchema);