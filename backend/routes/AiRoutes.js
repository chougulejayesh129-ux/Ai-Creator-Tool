const express = require("express");
const router = express.Router();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// SCRIPT GENERATOR
router.post("/script-generator", async (req, res) => {
  try {
    const { topic, platform, tone, duration } = req.body;

    if (!topic || !platform || !tone || !duration) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const prompt = `
Generate a ${tone} script for ${platform} on the topic "${topic}".
The script should be for ${duration}.
Make it engaging, creator-friendly, and ready to use.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    res.json({
      success: true,
      result: response.text,
    });
  } catch (error) {
    console.log("SCRIPT GENERATOR ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// CAPTION GENERATOR
router.post("/caption-generator", async (req, res) => {
  try {
    const { topic, platform, tone } = req.body;

    if (!topic || !platform || !tone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const prompt = `
Generate 5 engaging ${tone} captions for ${platform} about "${topic}".
Also include relevant hashtags.
Keep captions social-media friendly and viral-worthy.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    res.json({
      success: true,
      result: response.text,
    });
  } catch (error) {
    console.log("CAPTION GENERATOR ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;