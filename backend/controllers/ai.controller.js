// ========================================
// IMPORTS
// ========================================
const aiService =
  require("../services/aiService");

const Chat =
  require("../models/chat");

const Analytics =
  require("../models/Analytics");

// ✅ CACHE SYSTEM (STEP 59.3)
const {
  getCache,
  setCache
} = require("../services/aiCacheService");


// ========================================
// 🤖 AI CHAT CONTROLLER (MAIN)
// ========================================
exports.chatWithAI = async (req, res) => {

  try {

    const {
      type,
      message,
      duration
    } = req.body;

    const userId =
      req.user?.id || "guest";

    // ====================================
    // VALIDATION
    // ====================================
    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Message is required"
      });
    }

    // ====================================
    // CACHE KEY (OPTIMIZATION)
    // ====================================
    const cacheKey =
      `ai:${type || "tutor"}:${message}`;

    const cachedResponse =
      await getCache(cacheKey);

    // ====================================
    // RETURN CACHE IF EXISTS
    // ====================================
    if (cachedResponse) {

      return res.status(200).json({
        success: true,
        cached: true,
        type: type || "tutor",
        userMessage: message,
        aiResponse: JSON.parse(cachedResponse)
      });
    }

    // ====================================
    // CALL AI SERVICE (AGENT SYSTEM READY)
    // ====================================
    const aiResponse =
      await aiService(
        type || "tutor",
        message,
        userId
      );

    // ====================================
    // STORE CACHE (1 HOUR)
    // ====================================
    await setCache(
      cacheKey,
      aiResponse
    );

    // ====================================
    // SAVE CHAT (NON-BLOCKING)
    // ====================================
    Chat.create({
      userId,
      message,
      response: aiResponse
    }).catch((err) => {
      if (process.env.NODE_ENV !== "production") {
        console.error("Chat Save Error:", err.message);
      }
    });

    // ====================================
    // SAVE ANALYTICS (NON-BLOCKING)
    // ====================================
    Analytics.create({
      userId,
      feature: type || "AI Tutor",
      duration: duration || 0
    }).catch((err) => {
      if (process.env.NODE_ENV !== "production") {
        console.error("Analytics Save Error:", err.message);
      }
    });

    // ====================================
    // RESPONSE
    // ====================================
    return res.status(200).json({
      success: true,
      cached: false,
      type: type || "tutor",
      userMessage: message,
      aiResponse
    });

  } catch (error) {

    console.error(
      "AI Controller Error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message:
        "AI service failed. Please try again."
    });
  }
};


// ========================================
// 📊 ANALYTICS CONTROLLER
// ========================================
exports.trackAiUsage = async (req, res) => {

  try {

    const {
      feature,
      duration
    } = req.body;

    const userId =
      req.user?.id || "guest";

    await Analytics.create({
      userId,
      feature: feature || "AI Tutor",
      duration: duration || 0
    });

    return res.status(200).json({
      success: true,
      message: "Usage tracked successfully"
    });

  } catch (error) {

    console.error(
      "Analytics Error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};