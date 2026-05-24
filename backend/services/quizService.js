function buildQuizPrompt({
  className,
  subject,
  chapter,
  difficulty
}) {

  // Default fallback (important for safety)
  let difficultyRules = `
- Balanced difficulty
- Standard AP State Board level
- Mix of basic and conceptual questions
`;

  // EASY LEVEL
  if (difficulty === "easy") {
    difficultyRules = `
- Very simple questions
- Direct and basic concepts only
- No tricky logic
- Step-by-step thinking allowed
- Best for weak students
`;
  }

  // MEDIUM LEVEL
  if (difficulty === "medium") {
    difficultyRules = `
- Moderate difficulty questions
- Concept-based MCQs
- Some reasoning required
- Mix of formulas and understanding
- Best for average students
`;
  }

  // HARD LEVEL
  if (difficulty === "hard") {
    difficultyRules = `
- Advanced level questions
- Exam-tricky MCQs
- Multi-step reasoning required
- Competitive exam standard
- Best for strong students
`;
  }

  return `
You are an expert AP State Board teacher AI.

Generate 10 quiz questions.

Class: ${className}
Subject: ${subject}
Chapter: ${chapter}

Difficulty Level:
${difficulty}

Difficulty Rules:
${difficultyRules}

REQUIREMENTS:
- AP State syllabus aligned
- MCQ format (4 options each)
- Provide correct answer
- Provide simple explanation
- Use simple Telugu + English mix (where helpful)
- Student-friendly formatting

OUTPUT FORMAT:
Return strict JSON:
[
  {
    "question": "",
    "options": ["A", "B", "C", "D"],
    "answer": "",
    "explanation": ""
  }
]
`;
}

module.exports = buildQuizPrompt;