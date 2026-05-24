const axios = require("axios");
const fs = require("fs");
const path = require("path");
const buildLessonPrompt =
  require("../services/aiLessonService");

// ======================================
// 📚 GET CHAPTERS API
// ======================================

exports.getChapters = (req, res) => {

  try {

    const { className, subject } =
      req.params;

    const filePath = path.join(
      __dirname,
      `../data/ap-syllabus/${className}/${subject}.json`
    );

    // CHECK FILE EXISTS
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "Syllabus file not found"
      });
    }

    const data = JSON.parse(
      fs.readFileSync(filePath, "utf-8")
    );

    res.json({
      success: true,
      data
    });

  } catch (error) {

    console.error("Get Chapters Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};


// ======================================
// 🤖 AI LESSON GENERATION API
// ======================================

exports.generateLesson = async (req, res) => {

  try {

    const {
      className,
      subject,
      chapterNumber
    } = req.body;

    // STEP 1: LOAD SYLLABUS FILE
    const filePath = path.join(
      __dirname,
      `../data/ap-syllabus/${className}/${subject}.json`
    );

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "Syllabus file not found"
      });
    }

    const syllabus = JSON.parse(
      fs.readFileSync(filePath, "utf-8")
    );

    // STEP 2: FIND CHAPTER
    const chapter =
      syllabus.find(
        c => c.chapter == chapterNumber
      );

    if (!chapter) {
      return res.status(404).json({
        success: false,
        message: "Chapter not found"
      });
    }

    // STEP 3: BUILD AI PROMPT
    const prompt =
      buildLessonPrompt(
        className,
        subject,
        chapter
      );

    // STEP 4: CALL GEMINI AI
    const aiResponse =
      await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY",
        {
          contents: [
            {
              parts: [
                { text: prompt }
              ]
            }
          ]
        }
      );

    // STEP 5: RETURN RESPONSE
    res.json({
      success: true,
      lesson: aiResponse.data
    });

  } catch (error) {

    console.error("AI Lesson Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};