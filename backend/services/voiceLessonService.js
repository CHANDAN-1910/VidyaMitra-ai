const generateVoice = require("./voiceService");
const buildPrompt = require("./promptEngine");
const geminiAI = require("./geminiAI");

async function generateLessonAudio({
  className,
  subject,
  chapter
}) {

  // 1. Build AI prompt from syllabus
  const prompt = `
You are a teacher for Andhra Pradesh syllabus.

Class: ${className}
Subject: ${subject}
Chapter: ${chapter}

Explain in simple language for students.
Include examples and summary.
`;

  // 2. Get AI explanation
  const aiText = await geminiAI(prompt);

  // 3. Convert AI text → voice
  const audioFile = await generateVoice(aiText);

  return {
    text: aiText,
    audio: audioFile
  };
}

module.exports = generateLessonAudio;