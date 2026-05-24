// ======================================================
// IMPORTS
// ======================================================
const User = require("../models/User");

const buildChapterPrompt =
  require("../services/chapterAIService");

const geminiAI =
  require("../services/geminiAI");

const {
  detectWeakChapter
} = require("../utils/learningAnalyzer");


// ======================================================
// 🧠 AI - CHAPTER LEARNING
// ======================================================
exports.learnChapter = async (req, res) => {

  try {

    const {
      className,
      subject,
      chapter
    } = req.body;

    if (!className || !subject || !chapter) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    const prompt = buildChapterPrompt({
      className,
      subject,
      chapter,
      languageMode: "telugu-mix"
    });

    const aiResponse =
      await geminiAI(prompt);

    return res.json({
      success: true,
      explanation: aiResponse
    });

  } catch (error) {

    console.error("learnChapter Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};


// ======================================================
// 📘 MARK CHAPTER AS COMPLETED
// ======================================================
exports.markChapterCompleted = async (req, res) => {

  try {

    const {
      userId,
      chapterId,
      subject,
      className
    } = req.body;

    if (!userId || !chapterId) {
      return res.status(400).json({
        success: false,
        message: "Missing userId or chapterId"
      });
    }

    const user =
      await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const alreadyCompleted =
      user.completedChapters.some(
        (c) => c.chapterId === chapterId
      );

    if (!alreadyCompleted) {

      user.completedChapters.push({
        chapterId,
        subject,
        class: className,
        completedAt: new Date()
      });

      await user.save();
    }

    return res.json({
      success: true,
      message: "Chapter marked as completed"
    });

  } catch (error) {

    console.error("markChapterCompleted Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};


// ======================================================
// 📊 SAVE QUIZ SCORE
// ======================================================
exports.saveQuizScore = async (req, res) => {

  try {

    const {
      userId,
      chapterId,
      score,
      total
    } = req.body;

    if (!userId || !chapterId) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    const user =
      await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.quizScores.push({
      chapterId,
      score,
      total,
      date: new Date()
    });

    await user.save();

    return res.json({
      success: true,
      message: "Quiz score saved"
    });

  } catch (error) {

    console.error("saveQuizScore Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};


// ======================================================
// 🚨 SAVE QUIZ RESULT + DETECT WEAK CHAPTER
// ======================================================
exports.saveQuizResult = async (req, res) => {

  try {

    const {
      userId,
      chapterId,
      subject,
      className,
      score,
      total
    } = req.body;

    if (!userId || !chapterId) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    const user =
      await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // ==================================================
    // DETECT WEAK CHAPTER
    // ==================================================
    const result =
      detectWeakChapter(score, total);

    // ==================================================
    // STORE QUIZ SCORE HISTORY
    // ==================================================
    user.quizScores.push({
      chapterId,
      score,
      total,
      date: new Date()
    });

    // ==================================================
    // STORE WEAK CHAPTER IF REQUIRED
    // ==================================================
    if (result === "weak") {

      user.weakChapters.push({
        chapterId,
        subject,
        className,
        reason: "Low quiz score",
        score,
        total,
        detectedAt: new Date()
      });

    }

    await user.save();

    return res.json({
      success: true,
      message: "Quiz result processed",
      chapterStatus: result
    });

  } catch (error) {

    console.error("saveQuizResult Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};


// ======================================================
// 🔁 INCREMENT REVISION TRACKING (NEW ADDED FEATURE)
// ======================================================
exports.incrementRevision = async (req, res) => {

  try {

    const {
      userId,
      chapterId
    } = req.body;

    if (!userId || !chapterId) {
      return res.status(400).json({
        success: false,
        message: "Missing userId or chapterId"
      });
    }

    const user =
      await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // ==================================================
    // INIT MAP IF NOT EXISTS
    // ==================================================
    if (!user.revisionCount) {
      user.revisionCount = new Map();
    }

    const current =
      user.revisionCount.get(chapterId) || 0;

    user.revisionCount.set(
      chapterId,
      current + 1
    );

    await user.save();

    return res.json({
      success: true,
      revisionCount: current + 1
    });

  } catch (error) {

    console.error("incrementRevision Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};