const User = require("../models/User");

// ============================
// GENERATE QUIZ
// ============================
exports.generateQuiz = async (req, res) => {
  try {
    const { className, subject, chapter } = req.body;

    const prompt = `
Generate 10 MCQ questions for:
Class: ${className}
Subject: ${subject}
Chapter: ${chapter}

Include:
- 4 options
- correct answer
- simple explanation
`;

    const aiResponse = await geminiAI(prompt);

    res.json({
      success: true,
      quiz: aiResponse
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Quiz generation failed"
    });
  }
};

// ============================
// SAVE QUIZ RESULT
// ============================
exports.saveQuizResult = async (req, res) => {
  try {

    const userId = req.user?.id; // make sure auth middleware exists

    const {
      chapter,
      score,
      subject,
      className
    } = req.body;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    await User.findByIdAndUpdate(
      userId,
      {
        $push: {
          quizHistory: {
            chapter,
            score,
            subject,
            className,
            date: new Date()
          }
        }
      }
    );

    res.json({
      success: true,
      message: "Quiz saved successfully"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed to save quiz result"
    });
  }
};