const supabase =
  require("../config/supabase");

const {
  analyzeFeedback
} = require("../services/aiFeedbackService");

// =====================================
// CREATE FEEDBACK
// =====================================

exports.createFeedback = async (req, res) => {
  try {

    const {
      userId,
      rating,
      message,
      category
    } = req.body;

    const { data, error } =
      await supabase
        .from("feedback")
        .insert([
          {
            userId,
            rating,
            message,
            category,
            created_at: new Date()
          }
        ])
        .select();

    if (error) throw error;

    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      feedback: data[0]
    });

  } catch (error) {

    console.log("CREATE FEEDBACK ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// =====================================
// GET ALL FEEDBACKS
// =====================================

exports.getAllFeedbacks = async (req, res) => {
  try {

    const { data, error } =
      await supabase
        .from("feedback")
        .select("*")
        .order("created_at", {
          ascending: false
        });

    if (error) throw error;

    return res.status(200).json({
      success: true,
      count: data.length,
      feedbacks: data
    });

  } catch (error) {

    console.log("GET FEEDBACKS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// =====================================
// AI FEEDBACK ANALYSIS (FIXED)
// =====================================

exports.getFeedbackAnalysis = async (req, res) => {
  try {

    const { data, error } =
      await supabase
        .from("feedback")
        .select("*");

    if (error) throw error;

    if (!data || data.length === 0) {
      return res.status(200).json({
        success: true,
        analysis: {
          summary: "No feedback available",
          suggestions: []
        }
      });
    }

    const combinedText =
      data
        .map((f) => f.message || "")
        .join("\n");

    // ✅ SAFE AI CALL
    const analysis =
      await analyzeFeedback(combinedText);

    return res.status(200).json({
      success: true,
      totalFeedbacks: data.length,
      analysis
    });

  } catch (error) {

    console.log("AI ANALYSIS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};