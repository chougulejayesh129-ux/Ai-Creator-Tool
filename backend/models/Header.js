const mongoose = require("mongoose");

const navLinkSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
  },
  path: {
    type: String,
    required: true,
  },
});

const headerSchema = new mongoose.Schema(
  {
    logoText: {
      type: String,
      required: true,
    },
    desktopNavLinks: [navLinkSchema],
    mobileNavLinks: [navLinkSchema],
    signInText: {
      type: String,
      required: true,
    },
    signInPath: {
      type: String,
      required: true,
    },
    getStartedText: {
      type: String,
      required: true,
    },
    getStartedPath: {
      type: String,
      required: true,
    },
    logoutText: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Header", headerSchema);