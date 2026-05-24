// backend/services/promptBuilder.js

const buildLanguagePrompt =
  require("./languageEngine");

/**
 * Main Prompt Builder for VidyaMitra AI
 * Combines:
 * - language (telugu/english/mixed)
 * - teaching type (tutor/exam/curriculum)
 * - syllabus context (class, subject)
 */

function promptBuilder(options) {

  const {
    type = "tutor",
    message,
    language = "english",
    classLevel,
    subject
  } = options;

  // 1. BASE LANGUAGE PROMPT
  let basePrompt = buildLanguagePrompt(
    language,
    message,
    { classLevel, subject }
  );

  // 2. TEACHING STYLE MODES
  if (type === "exam") {
    return `
You are an exam paper generator.

Create a test based on:
${message}

Rules:
- MCQs
- Short answers
- Long answers
- Include difficulty levels

Language style:
${language}

${basePrompt}
    `.trim();
  }

  if (type === "curriculum") {
    return `
You are a curriculum planner.

Create a structured learning plan for:
${message}

Include:
- daily topics
- revision plan
- exercises

Language style:
${language}

${basePrompt}
    `.trim();
  }

  // DEFAULT: TUTOR MODE
  return `
You are an AI teacher (VidyaMitra AI).

Your job is to teach the student clearly.

Student Question:
${message}

Language preference:
${language}

Class Level:
${classLevel || "Not specified"}

Subject:
${subject || "General"}

${basePrompt}
  `.trim();
}

module.exports = promptBuilder;