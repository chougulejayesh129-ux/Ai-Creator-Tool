const mongoose = require("mongoose");

const optionSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: "",
  },
});

const scriptGeneratorPageSchema = new mongoose.Schema(
  {
    pageTitle: {
      type: String,
      required: true,
    },
    pageDescription: {
      type: String,
      required: true,
    },
    creditsText: {
      type: String,
      required: true,
    },
    costText: {
      type: String,
      required: true,
    },

    configTitle: {
      type: String,
      required: true,
    },
    configSubtitle: {
      type: String,
      required: true,
    },

    topicLabel: {
      type: String,
      required: true,
    },
    topicPlaceholder: {
      type: String,
      required: true,
    },

    platformLabel: {
      type: String,
      required: true,
    },
    platforms: [optionSchema],

    styleLabel: {
      type: String,
      required: true,
    },
    styles: [optionSchema],

    durationLabel: {
      type: String,
      required: true,
    },
    durations: [optionSchema],

    nicheLabel: {
      type: String,
      required: true,
    },
    niches: [optionSchema],

    generateButtonText: {
      type: String,
      required: true,
    },
    generatingButtonText: {
      type: String,
      required: true,
    },
    generateButtonCostText: {
      type: String,
      required: true,
    },
    resetButtonText: {
      type: String,
      required: true,
    },

    warningTitle: {
      type: String,
      required: true,
    },
    warningText: {
      type: String,
      required: true,
    },
    warningLinkText: {
      type: String,
      required: true,
    },
    warningLinkHref: {
      type: String,
      required: true,
    },

    outputTitle: {
      type: String,
      required: true,
    },
    copyButtonText: {
      type: String,
      required: true,
    },
    copiedButtonText: {
      type: String,
      required: true,
    },
    downloadButtonText: {
      type: String,
      required: true,
    },

    placeholderTitle: {
      type: String,
      required: true,
    },
    placeholderText: {
      type: String,
      required: true,
    },
    placeholderFeatures: [
      {
        type: String,
        required: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ScriptGeneratorPage", scriptGeneratorPageSchema);