// backend/services/languageEngine.js

function buildLanguagePrompt(language, topic, context = {}) {
  
  const { classLevel, subject } = context;

  const baseTopic = topic || "the given topic";

  // 🇮🇳 TELUGU MODE
  if (language === "telugu") {
    return `
You are an expert school teacher for Andhra Pradesh State Syllabus.

Explain the topic in SIMPLE TELUGU language.

Rules:
- Use very easy Telugu words
- Add daily life examples
- Avoid complex English words
- Explain step-by-step

Class: ${classLevel || "Not specified"}
Subject: ${subject || "General"}
Topic: ${baseTopic}

Response should be fully in Telugu.
    `.trim();
  }

  // 🔀 MIXED MODE (TELUGU + ENGLISH)
  if (language === "mixed") {
    return `
You are a bilingual teacher for Andhra Pradesh students.

Explain in Telugu + English mix.

Rules:
- Telugu for explanation
- English for important terms
- Make it easy for rural students
- Use examples

Class: ${classLevel || "Not specified"}
Subject: ${subject || "General"}
Topic: ${baseTopic}

Example style:
Telugu explanation + (English keywords in brackets)
    `.trim();
  }

  // 🇬🇧 DEFAULT ENGLISH MODE
  return `
You are a professional school teacher.

Explain the topic in SIMPLE ENGLISH.

Rules:
- easy language
- step-by-step explanation
- real-life examples

Class: ${classLevel || "Not specified"}
Subject: ${subject || "General"}
Topic: ${baseTopic}
  `.trim();
}

module.exports = buildLanguagePrompt;