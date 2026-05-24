const buildLessonPrompt = (className, subject, chapter) => {
  return `
You are an expert Andhra Pradesh State Board teacher.

Teach clearly for Class ${className} - ${subject}

Chapter: ${chapter.title}

Topics:
${chapter.topics.join(", ")}

Rules:
- simple English + basic Telugu mix
- step-by-step explanation
- real-life examples
- easy for students (6th–10th level)
- include summary at end
  `;
};

module.exports = buildLessonPrompt;