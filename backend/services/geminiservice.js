const axios = require("axios");
const logger = require("../utils/logger");
const buildPrompt = require("../ai/promptEngine");

// ==========================
// GEMINI CONFIG
// ==========================
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Recommended Gemini 1.5 Flash endpoint (correct format)
const GEMINI_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// ==========================
// CORE AI FUNCTION
// ==========================
const generateAIResponse = async (message, userId) => {
  try {
    if (!message || message.trim().length === 0) {
      return "No input provided.";
    }

    // ==========================
    // BUILD CONTEXTUAL PROMPT
    // ==========================
    const prompt = await buildPrompt(
      "tutor",
      message,
      userId
    );

    // ==========================
    // CALL GEMINI API
    // ==========================
    const response = await axios.post(
      GEMINI_URL,
      {
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `
You are VidyaMitra AI, an advanced AI tutor for students.

RULES:
- Explain in simple, clear steps
- Use real-life examples
- Be concise and structured
- Focus on learning, not long paragraphs

STUDENT CONTEXT:
${prompt}

USER QUESTION:
${message}
                `
              }
            ]
          }
        ],

        generationConfig: {
          temperature: 0.7,
          topP: 0.95,
          topK: 40,
          maxOutputTokens: 1024
        }
      },
      {
        timeout: 30000
      }
    );

    // ==========================
    // SAFE RESPONSE EXTRACTION
    // ==========================
    const aiText =
      response?.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) {
      logger.error("Empty Gemini response:", response?.data);
      return "Sorry, I couldn't generate a response.";
    }

    logger.info("Gemini response generated successfully");

    return aiText;

  } catch (error) {
    // ==========================
    // ERROR HANDLING
    // ==========================
    const errMsg =
      error?.response?.data?.error?.message ||
      error.message ||
      "Unknown error";

    logger.error("Gemini AI Error:", errMsg);

    return "AI service is temporarily unavailable. Please try again later.";
  }
};

// ==========================
// EXPORT
// ==========================
module.exports = generateAIResponse;