const mongoose = require("mongoose");

const platformSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: "",
  },
  color: {
    type: String,
    default: "",
  },
  maxLength: {
    type: Number,
    required: true,
  },
});

const toneSchema = new mongoose.Schema({
  value: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: "",
  },
  desc: {
    type: String,
    default: "",
  },
});

const contentTypeSchema = new mongoose.Schema({
  value: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: "",
  },
});

const lengthOptionSchema = new mongoose.Schema({
  value: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    default: "",
  },
});

const tabSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: "",
  },
});

const captionGeneratorPageSchema = new mongoose.Schema(
  {
    pageTitle: {
      type: String,
      required: true,
    },
    pageSubtitle: {
      type: String,
      required: true,
    },

    creditsLabel: {
      type: String,
      required: true,
    },
    generatedLabel: {
      type: String,
      required: true,
    },
    savedLabel: {
      type: String,
      required: true,
    },
    successRateLabel: {
      type: String,
      required: true,
    },
    successRateValue: {
      type: String,
      required: true,
    },

    platformSectionTitle: {
      type: String,
      required: true,
    },
    selectedPlatformText: {
      type: String,
      required: true,
    },

    contentSectionTitle: {
      type: String,
      required: true,
    },
    contentLabel: {
      type: String,
      required: true,
    },
    contentPlaceholder: {
      type: String,
      required: true,
    },
    contentTypeLabel: {
      type: String,
      required: true,
    },

    toneSectionTitle: {
      type: String,
      required: true,
    },
    captionLengthLabel: {
      type: String,
      required: true,
    },
    ctaLabel: {
      type: String,
      required: true,
    },
    includeCtaText: {
      type: String,
      required: true,
    },
    excludeCtaText: {
      type: String,
      required: true,
    },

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

    tabs: [tabSchema],

    emptyCaptionsTitle: {
      type: String,
      required: true,
    },
    emptyCaptionsText: {
      type: String,
      required: true,
    },
    emptyCaptionsSubtext: {
      type: String,
      required: true,
    },

    hashtagsTitle: {
      type: String,
      required: true,
    },
    copyAllButtonText: {
      type: String,
      required: true,
    },
    hashtagTipsTitle: {
      type: String,
      required: true,
    },
    hashtagTips: [
      {
        type: String,
        required: true,
      },
    ],
    emptyHashtagsTitle: {
      type: String,
      required: true,
    },
    emptyHashtagsText: {
      type: String,
      required: true,
    },

    savedTitle: {
      type: String,
      required: true,
    },
    emptySavedTitle: {
      type: String,
      required: true,
    },
    emptySavedText: {
      type: String,
      required: true,
    },

    copyButtonText: {
      type: String,
      required: true,
    },

    platforms: [platformSchema],
    tones: [toneSchema],
    contentTypes: [contentTypeSchema],
    lengthOptions: [lengthOptionSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("CaptionGeneratorPage", captionGeneratorPageSchema);