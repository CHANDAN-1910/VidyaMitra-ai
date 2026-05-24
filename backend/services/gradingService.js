const geminiAI =
  require("./geminiService");

const gradeAnswer = async (question, answer) => {

  const prompt = `
You are an expert teacher.

Evaluate this answer.

Question: ${question}

Student Answer: ${answer}

Give:
1. Score out of 10
2. Short feedback
`;

  const response =
    await geminiAI(prompt);

  return response;
};

module.exports = gradeAnswer;