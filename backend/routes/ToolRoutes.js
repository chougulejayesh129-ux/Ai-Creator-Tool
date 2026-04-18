const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");
const protect = require("../middleware/authMiddleware");
const User = require("../models/User");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

router.post("/generate-script", protect, async (req, res) => {
  try {
    console.log("=== SCRIPT ROUTE HIT ===");
    console.log("BODY:", req.body);
    console.log("USER:", req.user);

    const { topic, platform, style, duration, niche } = req.body;

    if (!topic || !platform || !style || !duration || !niche) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const remainingCredits = Math.max(
      0,
      (user.totalCredits || 10) - (user.usedCredits || 0)
    );

    if (remainingCredits < 2) {
      return res.status(400).json({ message: "Insufficient credits" });
    }

    console.log("Calling Groq...");

    const prompt = `
You are an ELITE viral content strategist, retention expert, short-form video scriptwriter, and creator growth consultant.

Your job is to generate PREMIUM, HIGH-CONVERTING, HIGH-RETENTION scripts for creators.

Content Details:
- Topic: ${topic}
- Platform: ${platform}
- Style: ${style}
- Duration: ${duration} seconds
- Niche: ${niche}

Your output must feel like it was written by a top content strategist who understands viral psychology, emotional triggers, storytelling, attention retention, and social media growth.

VERY IMPORTANT RULES:
- Do NOT write generic content
- Do NOT sound robotic or textbook-like
- Write like a real creator would speak on camera
- Use punchy, emotional, curiosity-driven wording
- Maximize audience retention
- Optimize for shares, saves, watch time, and engagement
- Make the hook EXTREMELY powerful
- Keep the pacing strong
- Make every line feel intentional and high-value
- Tailor everything specifically for ${platform}

Return the output in the EXACT format below:

========================================
🎯 CONTENT STRATEGY SUMMARY
- Target viewer emotion:
- Best audience angle:
- Why this topic can perform well:
- Viral potential score out of 10:

🔥 5 VIRAL TITLE IDEAS
Give 5 title ideas that are clickable and creator-ready

🪝 5 EXTREME HOOK OPTIONS
Write 5 very strong hooks for the first 1–3 seconds
Each hook should stop the scroll immediately

🎬 FULL FINAL SCRIPT
Write one polished final script in natural spoken format.
This script should include:
- Hook
- Intro
- Main value delivery
- Pattern interrupt moments
- Emotional or curiosity pull
- Strong ending
- CTA

⚡ PATTERN INTERRUPTS / RETENTION BOOSTERS
Give 5 retention ideas the creator can insert during the video

🎥 SHOT / B-ROLL IDEAS
Give 8 powerful visual ideas for editing and B-roll

📝 TEXT OVERLAY IDEAS
Give 8 short text overlays to show on screen during the video

🎯 CTA OPTIONS
Give 5 strong CTA lines for engagement

🏷 HASHTAGS
Give 15 relevant hashtags

💡 BONUS CREATOR NOTES
- Best delivery tone
- Best camera style
- Best hook delivery suggestion
- Best thumbnail text
- Best caption angle
- What would make this more viral

IMPORTANT:
Make this output PREMIUM, POWERFUL, CREATOR-READY, and EXTREMELY ACTIONABLE.
This should feel like something a professional creator strategist would charge money for.
========================================
`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a top-tier viral content strategist, expert short-form video script writer, creator growth consultant, and retention specialist. Your writing must always be premium, powerful, psychologically engaging, creator-ready, and optimized for virality."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.95,
    });

    const script = completion.choices[0]?.message?.content || "No script generated.";

    console.log("Groq response success", script);

    user.usedCredits = (user.usedCredits || 0) + 2;
    await user.save();

    const updatedCredits = Math.max(
      0,
      (user.totalCredits || 10) - (user.usedCredits || 0)
    );

    res.json({
      success: true,
      script,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        credits: updatedCredits,
        totalCredits: user.totalCredits,
        usedCredits: user.usedCredits,
        plan: user.plan,
        isNewUser: user.isNewUser,
      },
    });
  } catch (error) {
    console.log("GROQ ERROR FULL:", error);
    console.log("GROQ ERROR MESSAGE:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate script",
      error: error.message,
    });
  }
});

router.post("/generate-caption", protect, async (req, res) => {
  try {
    console.log("=== CAPTION ROUTE HIT ===");
    console.log("BODY:", req.body);
    console.log("USER:", req.user);

    const {
      content,
      platform,
      tone,
      hashtags,
      cta,
      contentType,
      captionLength
    } = req.body;

    if (!content || !platform || !tone || !contentType || !captionLength) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const remainingCredits = Math.max(
      0,
      (user.totalCredits || 10) - (user.usedCredits || 0)
    );

    if (remainingCredits < 1) {
      return res.status(400).json({ message: "Insufficient credits" });
    }

    console.log("Calling Groq for captions...");

    const prompt = `
You are an ELITE social media caption strategist, viral copywriter, and engagement expert.

Your job is to generate PREMIUM, HIGH-CONVERTING, HIGH-ENGAGEMENT captions for creators and brands.

Content Details:
- Content: ${content}
- Platform: ${platform}
- Tone: ${tone}
- Hashtags Mode: ${hashtags}
- Include CTA: ${cta}
- Content Type: ${contentType}
- Caption Length: ${captionLength}

VERY IMPORTANT RULES:
- Generate EXACTLY 3 unique captions
- Each caption must be platform-optimized for ${platform}
- Match the selected tone perfectly
- Make the copy sound natural, modern, creator-ready, and highly engaging
- If CTA is true, include a strong CTA
- Also generate EXACTLY 12 relevant hashtags
- Do NOT return explanation
- Do NOT return markdown
- Do NOT return code block
- Return ONLY valid JSON

Return the output in this EXACT JSON format:

{
  "captions": [
    {
      "text": "Caption 1 here"
    },
    {
      "text": "Caption 2 here"
    },
    {
      "text": "Caption 3 here"
    }
  ],
  "hashtags": [
    "#tag1",
    "#tag2",
    "#tag3",
    "#tag4",
    "#tag5",
    "#tag6",
    "#tag7",
    "#tag8",
    "#tag9",
    "#tag10",
    "#tag11",
    "#tag12"
  ]
}
`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a top-tier social media caption strategist and viral copywriter. You must always return strict JSON only."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.9,
    });

    const rawContent = completion.choices[0]?.message?.content || "";
    console.log("Groq caption response , success:");

    const cleanAndFixJSON = (text) => {
      if (!text) return "";

      let cleaned = text
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

      const firstBrace = cleaned.indexOf("{");
      if (firstBrace !== -1) {
        cleaned = cleaned.substring(firstBrace);
      }

      const lastBrace = cleaned.lastIndexOf("}");
      if (lastBrace !== -1) {
        cleaned = cleaned.substring(0, lastBrace + 1);
      }

      cleaned = cleaned.replace(/\]\s*\]/g, "]");
      cleaned = cleaned.replace(/,\s*}/g, "}");
      cleaned = cleaned.replace(/,\s*]/g, "]");

      return cleaned;
    };

    const pickTags = (idx) => {
      const choices = [
        ["trending", "high-engagement"],
        ["creative", "viral-potential"],
        ["authentic", "relatable"]
      ];
      return choices[idx % choices.length];
    };

    const fallbackHashtags = {
      instagram: ["#instagram", "#instagood", "#reels", "#explore", "#viral", "#trending"],
      facebook: ["#facebook", "#community", "#socialmedia", "#engagement", "#share", "#viral"],
      linkedin: ["#linkedin", "#business", "#networking", "#professional", "#growth", "#leadership"],
      twitter: ["#twitter", "#trending", "#viral", "#discussion", "#socialmedia", "#news"],
      tiktok: ["#tiktok", "#fyp", "#viral", "#trending", "#foryou", "#explore"]
    };

    let parsed;

    try {
      const fixedJson = cleanAndFixJSON(rawContent);
      console.log("Fixed caption JSON:", fixedJson);
      parsed = JSON.parse(fixedJson);
    } catch (parseError) {
      console.log("CAPTION JSON PARSE ERROR:", parseError.message);

      parsed = {
        captions: [
          { text: `✨ ${content}` },
          { text: `🚀 Check this out: ${content}` },
          { text: `🔥 Let's talk about ${content}` }
        ],
        hashtags: fallbackHashtags[platform] || fallbackHashtags.instagram
      };
    }

    const captions = Array.isArray(parsed.captions)
      ? parsed.captions.map((item, index) => {
          const text = typeof item === "string" ? item : item.text || "";
          return {
            text,
            engagement: Math.floor(Math.random() * 20) + 80,
            length: text.length,
            tags: pickTags(index)
          };
        })
      : [];

    const finalHashtags = Array.isArray(parsed.hashtags) && parsed.hashtags.length > 0
      ? parsed.hashtags
      : (fallbackHashtags[platform] || fallbackHashtags.instagram);

    user.usedCredits = (user.usedCredits || 0) + 1;
    await user.save();
    

    const updatedCredits = Math.max(
      0,
      (user.totalCredits || 10) - (user.usedCredits || 0)
    );

    res.json({
      success: true,
      captions,
      hashtags: finalHashtags,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        credits: updatedCredits,
        totalCredits: user.totalCredits,
        usedCredits: user.usedCredits,
        plan: user.plan,
        isNewUser: user.isNewUser,
      },
    });
  } catch (error) {
    console.log("CAPTION GROQ ERROR FULL:", error);
    console.log("CAPTION GROQ ERROR MESSAGE:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate captions",
      error: error.message,
    });
  }
});

module.exports = router;