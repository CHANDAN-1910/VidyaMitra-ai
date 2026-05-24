const express = require("express");
const router = express.Router();

const fs = require("fs");
const path = require("path");

// ======================================================
// 📚 GET CHAPTERS BY CLASS + SUBJECT
// ======================================================
router.get("/chapters/:className/:subject", async (req, res) => {
  try {
    const { className, subject } = req.params;

    const filePath = path.join(
      __dirname,
      `../data/ap-syllabus/${className}/${subject}.json`
    );

    // ❌ FILE NOT FOUND CHECK
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "Syllabus file not found",
        hint: "Check className and subject folder structure"
      });
    }

    // 📖 READ FILE
    const rawData = fs.readFileSync(filePath, "utf-8");
    const chapters = JSON.parse(rawData);

    return res.status(200).json({
      success: true,
      className,
      subject,
      chapters
    });

  } catch (error) {
    console.log("CHAPTER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching chapters"
    });
  }
});


// ======================================================
// 🤖 AI LEARNING ENGINE (CHAPTER TEACHING)
// ======================================================
router.post("/learn", async (req, res) => {
  try {
    const {
      className,
      subject,
      chapterTitle,
      language = "english"
    } = req.body;

    if (!className || !subject || !chapterTitle) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    // 🧠 AI PROMPT ENGINE
    const prompt = `
You are an expert Andhra Pradesh State Board teacher.

Teach the following chapter in a very simple way.

CLASS: ${className}
SUBJECT: ${subject}
CHAPTER: ${chapterTitle}
LANGUAGE: ${language}

RULES:
- Explain step by step
- Use simple language
- Give real-life examples
- Make it easy for 6th–10th students
- Focus only on AP State syllabus
- End with short summary
    `;

    // ==================================================
    // 🤖 GEMINI / OPENAI INTEGRATION (READY HOOK)
    // ==================================================

    // 👉 Replace this with real Gemini API later
    // Example:
    // const response = await gemini.generateContent(prompt);

    const aiResponse = {
      lesson: `📘 AI Lesson for "${chapterTitle}" generated successfully.`,
      note: "Connect Gemini/OpenAI API here"
    };

    return res.status(200).json({
      success: true,
      input: {
        className,
        subject,
        chapterTitle,
        language
      },
      prompt,
      aiResponse
    });

  } catch (error) {
    console.log("AI ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "AI lesson generation failed"
    });
  }
});

module.exports = router;