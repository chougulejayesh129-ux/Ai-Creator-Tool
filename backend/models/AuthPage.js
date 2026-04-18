const mongoose = require("mongoose");

const passwordTipSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
});

const authPageSchema = new mongoose.Schema(
  {
    loginTitle: {
      type: String,
      required: true,
    },
    signupTitle: {
      type: String,
      required: true,
    },
    forgotPasswordTitle: {
      type: String,
      required: true,
    },
    emailVerifiedTitle: {
      type: String,
      required: true,
    },

    namePlaceholder: {
      type: String,
      required: true,
    },
    emailPlaceholder: {
      type: String,
      required: true,
    },
    registeredEmailPlaceholder: {
      type: String,
      required: true,
    },
    passwordPlaceholder: {
      type: String,
      required: true,
    },
    confirmPasswordPlaceholder: {
      type: String,
      required: true,
    },
    newPasswordPlaceholder: {
      type: String,
      required: true,
    },

    forgotPasswordText: {
      type: String,
      required: true,
    },
    verifyEmailButtonText: {
      type: String,
      required: true,
    },
    updatePasswordButtonText: {
      type: String,
      required: true,
    },
    loginButtonText: {
      type: String,
      required: true,
    },
    signupButtonText: {
      type: String,
      required: true,
    },
    googleButtonText: {
      type: String,
      required: true,
    },

    signupToggleText: {
      type: String,
      required: true,
    },
    loginToggleText: {
      type: String,
      required: true,
    },

    backToLoginText: {
      type: String,
      required: true,
    },
    backToHomeText: {
      type: String,
      required: true,
    },

    termsTextPrefix: {
      type: String,
      required: true,
    },
    termsLinkText: {
      type: String,
      required: true,
    },

    signupSuccessMessage: {
      type: String,
      required: true,
    },
    resetPasswordSuccessMessage: {
      type: String,
      required: true,
    },

    passwordTips: [passwordTipSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("AuthPage", authPageSchema);