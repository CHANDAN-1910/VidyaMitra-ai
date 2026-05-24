function buildExamPrompt(className, subject, topic) {
  return `
You are an expert AI exam generator for Indian students.

Create a MCQ exam.

Rules:
- Class: ${className}
- Subject: ${subject}
- Topic: ${topic}

Generate:
- 10 MCQs
- 4 options each
- Only one correct answer
- Return STRICT JSON format:

{
  "questions": [
    {
      "question": "",
      "options": ["A", "B", "C", "D"],
      "answer": "A"
    }
  ]
}
`;
}

module.exports = buildExamPrompt;