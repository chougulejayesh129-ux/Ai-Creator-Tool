const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const router = express.Router();
const User = require("../models/User");
const sendEmail = require("../utils/SendEmail");

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !/^[A-Za-z ]+$/.test(name)) {
      return res.status(400).json({ message: "Invalid name: only alphabets allowed" });
    }

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }

    if (password.length > 15) {
      return res.status(400).json({ message: "Password cannot exceed 15 characters" });
    }

    if (!/[A-Z]/.test(password)) {
      return res.status(400).json({ message: "Password must include at least 1 uppercase letter" });
    }

    if (!/\d/.test(password)) {
      return res.status(400).json({ message: "Password must include at least 1 number" });
    }

    if (!/[\W_]/.test(password)) {
      return res.status(400).json({ message: "Password must include at least 1 special character" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      credits: 10,
      totalCredits: 10,
      usedCredits: 0,
      plan: "free",
      isNewUser: true,
    });

    res.status(201).json({
      message: "Signup successful",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        credits: newUser.credits,
        totalCredits: newUser.totalCredits,
        usedCredits: newUser.usedCredits,
        plan: newUser.plan,
        isNewUser: newUser.isNewUser,
      },
      token: generateToken(newUser._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const remainingCredits = Math.max(
      0,
      (existingUser.totalCredits || 10) - (existingUser.usedCredits || 0)
    );

    res.json({
      message: "Login successful",
      user: {
        _id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        credits: remainingCredits,
        totalCredits: existingUser.totalCredits,
        usedCredits: existingUser.usedCredits,
        plan: existingUser.plan || "free",
        isNewUser: existingUser.isNewUser,
      },
      token: generateToken(existingUser._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// FORGOT PASSWORD
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User with this email does not exist" });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 minutes
    await user.save();

    const resetUrl = `${process.env.FRONTEND_URL}/auth?token=${resetToken}`;

    const message = `
      <h2>Password Reset Request</h2>
      <p>You requested a password reset.</p>
      <p>Click the link below to reset your password:</p>
      <a href="${resetUrl}" target="_blank">${resetUrl}</a>
      <p>This link will expire in 15 minutes.</p>
    `;

    await sendEmail({
      email: user.email,
      subject: "Password Reset Link",
      message,
    });

    res.json({ message: "Reset password link sent to your email" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// RESET PASSWORD USING TOKEN
router.post("/reset-password/:token", async (req, res) => {
  try {
    const { newPassword, confirmPassword } = req.body;
    const { token } = req.params;

    if (!newPassword) {
      return res.status(400).json({ message: "Password is required" });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }

    if (newPassword.length > 15) {
      return res.status(400).json({ message: "Password cannot exceed 15 characters" });
    }

    if (!/[A-Z]/.test(newPassword)) {
      return res.status(400).json({ message: "Password must include an uppercase letter" });
    }

    if (!/\d/.test(newPassword)) {
      return res.status(400).json({ message: "Password must include a number" });
    }

    if (!/[\W_]/.test(newPassword)) {
      return res.status(400).json({ message: "Password must include a special symbol" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired reset token" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpire = null;

    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;