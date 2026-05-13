const axios = require("axios");
const logger = require("../utils/logger");

// ==========================
// GEMINI AI SERVICE
// ==========================
const generateAIResponse = async (message) => {
  try {

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.0-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `You are VidyaMitra AI, a helpful tutor for students. 
Explain clearly in simple terms with examples.

User: ${message}`
              }
            ]
          }
        ]
      }
    );

    const aiText =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text;

    // ✅ SUCCESS LOG (ONLY IN DEV)
    logger.success("Gemini response generated successfully");

    return aiText || "No response from AI";

  } catch (error) {

    // ==========================
    // PRODUCTION SAFE ERROR LOG
    // ==========================
    logger.error(
      "Gemini AI Error",
      error.response?.data || error.message
    );

    return "AI service error. Please try again later.";
  }
};

module.exports = generateAIResponse;