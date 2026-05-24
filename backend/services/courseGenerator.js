const geminiAI = require("./geminiService");

async function generateCourse(topic, level) {

  const prompt = `
You are an expert AI course creator.

Create a complete structured course.

TOPIC:
${topic}

DIFFICULTY LEVEL:
${level}

RULES BASED ON LEVEL:

🟢 Beginner:
- Use simple language
- Basic concepts only
- Step-by-step explanations
- No complex theory

🟡 Intermediate:
- Include practical examples
- Add real-world use cases
- Moderate depth explanation
- Some projects

🔴 Advanced:
- Deep technical concepts
- Architecture-level explanation
- Edge cases and optimizations
- Industry-level knowledge
- System design thinking

REQUIREMENTS:
- Make it structured and high quality
- Ensure clarity and progression
- Keep learning logical and step-by-step

OUTPUT FORMAT (STRICT JSON ONLY):

{
  "title": "",
  "description": "",
  "level": "${level}",
  "modules": [
    {
      "moduleTitle": "",
      "lessons": [
        ""
      ]
    }
  ],
  "quizzes": [
    {
      "question": "",
      "options": [],
      "answer": ""
    }
  ],
  "assignments": [
    ""
  ],
  "flashcards": [
    {
      "front": "",
      "back": ""
    }
  ],
  "finalProject": ""
}
`;

  try {
    const response = await geminiAI(prompt);

    return response;

  } catch (error) {
    console.error("Course Generation Error:", error);

    return {
      success: false,
      message: "Failed to generate course"
    };
  }
}

module.exports = generateCourse;