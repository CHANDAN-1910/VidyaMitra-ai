const geminiAI = require("../services/geminiService");

/**
 * 🧠 AI TUTOR CONTROLLER
 * Handles student questions and returns AI answer
 */
const tutorController = async (req, res) => {

  try {

    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required"
      });
    }

    // AI Prompt
    const prompt = `
You are a helpful AI tutor for students.

Explain clearly step by step:

Question: ${message}
    `;

    const reply = await geminiAI(prompt);

    res.json({
      success: true,
      reply
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = tutorController;