const mongoose = require("mongoose");

const navItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  href: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  special: {
    type: String,
    default: "",
  },
});

const dashboardLayoutSchema = new mongoose.Schema(
  {
    sidebarTitle: {
      type: String,
      required: true,
    },
    topbarTitle: {
      type: String,
      required: true,
    },
    navigation: [navItemSchema],
    bottomNavigation: [navItemSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("DashboardLayout", dashboardLayoutSchema);