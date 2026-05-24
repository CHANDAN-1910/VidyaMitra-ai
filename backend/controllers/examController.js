const supabase = require("../db/supabaseClient");
const buildExamPrompt = require("../services/examAIService");
const axios = require("axios");

// ======================================================
// STEP 1 — CREATE EXAM (MANUAL)
// ======================================================
exports.createExam = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("exams")
      .insert([req.body])
      .select();

    if (error) throw error;

    return res.status(201).json({
      success: true,
      message: "Exam created successfully",
      exam: data[0]
    });

  } catch (error) {
    console.error("Create Exam Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Error creating exam"
    });
  }
};

// ======================================================
// STEP 2 — GENERATE EXAM (AI POWERED)
// ======================================================
exports.generateExam = async (req, res) => {
  try {
    const { className, subject, topic } = req.body;

    if (!className || !subject || !topic) {
      return res.status(400).json({
        success: false,
        message: "className, subject, topic are required"
      });
    }

    const prompt = buildExamPrompt(className, subject, topic);

    const aiResponse = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      }
    );

    const aiData = aiResponse.data;

    // Save exam in Supabase
    const { data, error } = await supabase
      .from("exams")
      .insert([
        {
          title: `${topic} Test`,
          class_name: className,
          subject,
          duration: 30,
          questions: aiData
        }
      ])
      .select();

    if (error) throw error;

    return res.status(201).json({
      success: true,
      message: "AI Exam generated successfully",
      exam: data[0],
      aiResponse: aiData
    });

  } catch (error) {
    console.error("Generate Exam Error:", error);

    return res.status(500).json({
      success: false,
      message: "Error generating exam"
    });
  }
};

// ======================================================
// STEP 3 — GET EXAM BY ID
// ======================================================
exports.getExam = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("exams")
      .select("*")
      .eq("id", req.params.id)
      .single();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Exam not found"
      });
    }

    return res.json({
      success: true,
      exam: data
    });

  } catch (error) {
    console.error("Get Exam Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Error fetching exam"
    });
  }
};

// ======================================================
// STEP 4 — SUBMIT EXAM + EVALUATION
// ======================================================
exports.submitExam = async (req, res) => {
  try {
    const { examId, answers, userId } = req.body;

    if (!examId || !answers || !userId) {
      return res.status(400).json({
        success: false,
        message: "examId, answers, userId required"
      });
    }

    const { data: exam, error } = await supabase
      .from("exams")
      .select("*")
      .eq("id", examId)
      .single();

    if (error || !exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found"
      });
    }

    let score = 0;

    const questions = exam.questions || [];

    questions.forEach((q, i) => {
      if (answers[i] === q.answer) {
        score++;
      }
    });

    const { data: result, error: resultError } = await supabase
      .from("results")
      .insert([
        {
          user_id: userId,
          exam_id: examId,
          score,
          total: questions.length,
          answers
        }
      ])
      .select();

    if (resultError) throw resultError;

    return res.json({
      success: true,
      message: "Exam submitted successfully",
      score,
      total: questions.length,
      result: result[0]
    });

  } catch (error) {
    console.error("Submit Exam Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while submitting exam"
    });
  }
};