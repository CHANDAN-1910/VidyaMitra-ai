const Exam = require("../models/Exam");

const geminiAI =
  require("../services/geminiService");

const gradeAnswer =
  require("../services/gradingService");

// =======================================
// GENERATE EXAM
// =======================================
exports.generateExam = async (req, res) => {

  try {

    const {
      subject,
      difficulty
    } = req.body;

    // VALIDATION
    if (!subject || !difficulty) {

      return res.status(400).json({
        success: false,
        message:
          "Subject and difficulty are required"
      });

    }

    // AI PROMPT
    const prompt = `
You are an expert teacher.

Generate a ${difficulty} level exam
for the subject: ${subject}.

Include:

1. Multiple Choice Questions (MCQs)
2. Short Answer Questions
3. Long Answer Questions
4. Correct answers for MCQs
5. Clean formatting
6. Proper numbering
`;

    // GENERATE EXAM USING GEMINI
    const response =
      await geminiAI(prompt);

    // SUCCESS RESPONSE
    return res.status(200).json({

      success: true,

      subject,

      difficulty,

      exam: response

    });

  } catch (error) {

    console.error(
      "Exam Generation Error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Failed to generate exam",

      error: error.message

    });

  }

};

// =======================================
// EVALUATE EXAM
// =======================================
exports.evaluateExam = async (req, res) => {

  try {

    const {
      subject,
      questions
    } = req.body;

    // VALIDATION
    if (
      !subject ||
      !questions ||
      !Array.isArray(questions)
    ) {

      return res.status(400).json({
        success: false,
        message:
          "Subject and questions are required"
      });

    }

    let totalScore = 0;

    let feedbackReport = [];

    // LOOP THROUGH QUESTIONS
    for (let q of questions) {

      // VALIDATE QUESTION
      if (!q.question || !q.answer) {
        continue;
      }

      // AI EVALUATION
      const result =
        await gradeAnswer(
          q.question,
          q.answer
        );

      feedbackReport.push(result);

      // EXTRACT SCORE FROM AI RESPONSE
      const score =
        parseInt(
          result.match(/\d+/)?.[0] || 0
        );

      totalScore += score;

    }

    // SAVE RESULT IN DATABASE
    const exam =
      await Exam.create({

        userId: req.user.id,

        subject,

        questions,

        totalScore,

        feedback:
          feedbackReport.join("\n\n")

      });

    // SUCCESS RESPONSE
    return res.status(200).json({

      success: true,

      message:
        "Exam evaluated successfully",

      exam

    });

  } catch (error) {

    console.error(
      "Exam Evaluation Error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Failed to evaluate exam",

      error: error.message

    });

  }

};