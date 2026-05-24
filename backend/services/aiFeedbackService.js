const {
  GoogleGenerativeAI
} = require("@google/generative-ai");

// ==============================
// GEMINI CONFIGURATION
// ==============================

const genAI =
  new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
  );

// ==============================
// AI FEEDBACK ANALYSIS FUNCTION
// ==============================

async function analyzeFeedback(
  feedbackText
) {

  try {

    // ==========================
    // VALIDATE INPUT
    // ==========================

    if (
      !feedbackText ||
      feedbackText.trim() === ""
    ) {

      return `
No feedback available for analysis.
`;

    }

    // ==========================
    // LOAD GEMINI MODEL
    // ==========================

    const model =
      genAI.getGenerativeModel({
        model: "gemini-1.5-flash"
      });

    // ==========================
    // AI PROMPT
    // ==========================

    const prompt = `
You are an expert AI Product Analyst for an AI-powered EdTech platform called VidyaMitra AI.

Analyze the following user feedback.

Your tasks:

1. Summarize major complaints
2. Detect overall user sentiment
3. Identify repeated/common issues
4. Suggest product improvements
5. Mention positive feedback if any

Return the response in this format:

SUMMARY:
...

USER SENTIMENT:
...

COMMON ISSUES:
...

SUGGESTED IMPROVEMENTS:
...

POSITIVE FEEDBACK:
...

USER FEEDBACK:
${feedbackText}
`;

    // ==========================
    // GENERATE AI RESPONSE
    // ==========================

    const result =
      await model.generateContent(
        prompt
      );

    // ==========================
    // EXTRACT RESPONSE TEXT
    // ==========================

    const response =
      await result.response;

    const text =
      response.text();

    return text;

  } catch (error) {

    // ==========================
    // ERROR HANDLING
    // ==========================

    console.error(
      "AI Feedback Analysis Error:",
      error.message
    );

    return `
AI feedback analysis failed.
Please try again later.
`;

  }

}

// ==============================
// EXPORT FUNCTION
// ==============================

module.exports = analyzeFeedback;