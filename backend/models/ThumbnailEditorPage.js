const mongoose = require("mongoose");

const aspectRatioSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
});

const textPresetSchema = new mongoose.Schema({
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
    required: true,
  },
});

const thumbnailEditorPageSchema = new mongoose.Schema(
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
    maxExportLabel: {
      type: String,
      required: true,
    },
    maxExportValue: {
      type: String,
      required: true,
    },
    formatsLabel: {
      type: String,
      required: true,
    },
    formatsValue: {
      type: String,
      required: true,
    },

    imageSectionTitle: {
      type: String,
      required: true,
    },
    uploadTitle: {
      type: String,
      required: true,
    },
    uploadSubtitle: {
      type: String,
      required: true,
    },
    processingText: {
      type: String,
      required: true,
    },
    dropText: {
      type: String,
      required: true,
    },

    aiGenerateButtonText: {
      type: String,
      required: true,
    },
    aiGenerateCostText: {
      type: String,
      required: true,
    },
    generatingButtonText: {
      type: String,
      required: true,
    },

    insufficientCreditsText: {
      type: String,
      required: true,
    },
    upgradeLinkText: {
      type: String,
      required: true,
    },
    upgradeLinkHref: {
      type: String,
      required: true,
    },

    textSectionTitle: {
      type: String,
      required: true,
    },
    headlineLabel: {
      type: String,
      required: true,
    },
    headlinePlaceholder: {
      type: String,
      required: true,
    },
    textColorLabel: {
      type: String,
      required: true,
    },
    backgroundPillLabel: {
      type: String,
      required: true,
    },
    fontSizeLabel: {
      type: String,
      required: true,
    },
    shadowLabel: {
      type: String,
      required: true,
    },
    quickPositionLabel: {
      type: String,
      required: true,
    },

    previewSectionTitle: {
      type: String,
      required: true,
    },
    previewSubtitle: {
      type: String,
      required: true,
    },
    downloadButtonText: {
      type: String,
      required: true,
    },
    processingDownloadText: {
      type: String,
      required: true,
    },

    emptyPreviewTitle: {
      type: String,
      required: true,
    },
    emptyPreviewSubtitle: {
      type: String,
      required: true,
    },

    aspectRatioLabel: {
      type: String,
      required: true,
    },

    aspectRatios: [aspectRatioSchema],
    textPresets: [textPresetSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ThumbnailEditorPage", thumbnailEditorPageSchema);