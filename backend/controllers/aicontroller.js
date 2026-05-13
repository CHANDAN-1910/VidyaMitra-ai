const generateAIResponse =
  require("../services/aiService");

// =========================
// AI CHAT CONTROLLER
// =========================
exports.chatWithAI = async (req, res) => {

  try {

    const { message } = req.body;

    // Validate input
    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message required"
      });
    }

    // Call AI service
    const aiResponse =
      await generateAIResponse(message);

    return res.status(200).json({
      success: true,
      aiResponse
    });

  } catch (error) {

    // =========================
    // PRODUCTION SAFE ERROR HANDLING
    // =========================

    if (process.env.NODE_ENV !== "production") {
      // Only visible in development
      console.error(
        "AI Controller Error:",
        error.message
      );
    }

    // Optional: log full error for debugging tools (future upgrade)
    // logger.error(error);

    return res.status(500).json({
      success: false,
      message: "AI Error"
    });
  }
};