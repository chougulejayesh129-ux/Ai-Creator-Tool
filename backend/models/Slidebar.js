const mongoose = require("mongoose");

const slidebarLinkSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
  },
  path: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
});

const slidebarSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    allowedRoutes: [
      {
        type: String,
        required: true,
      },
    ],
    navLinks: [slidebarLinkSchema],
    themeLabel: {
      type: String,
      required: true,
    },
    footerButtonText: {
      type: String,
      required: true,
    },
    footerButtonIcon: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Slidebar", slidebarSchema);