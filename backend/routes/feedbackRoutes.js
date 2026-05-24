const express = require("express");
const router = express.Router();

// ======================================================
// SUPABASE CLIENT
// ======================================================
const supabase = require("../config/supabase");

// ======================================================
// CONTROLLER (SAFE IMPORT)
// ======================================================
let getFeedbackAnalysis = null;

try {
  const controller = require("../controllers/feedbackController");
  getFeedbackAnalysis = controller?.getFeedbackAnalysis;
} catch (err) {
  console.error("❌ feedbackController missing or broken:", err.message);
}

// ======================================================
// VALIDATION HELPER
// ======================================================
function isValidString(value) {
  return value && typeof value === "string" && value.trim().length > 0;
}

// ======================================================
// CREATE FEEDBACK
// ======================================================
router.post("/", async (req, res) => {
  try {
    const { userId, rating, message, category } = req.body;

    // VALIDATION
    if (!isValidString(message) || !rating) {
      return res.status(400).json({
        success: false,
        message: "Rating and message are required",
      });
    }

    // INSERT INTO SUPABASE
    const { data, error } = await supabase
      .from("feedback")
      .insert([
        {
          userId: userId || null,
          rating,
          message: message.trim(),
          category: category || "general",
        },
      ])
      .select();

    if (error) {
      throw error;
    }

    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      feedback: data?.[0] || null,
    });
  } catch (error) {
    console.error("❌ CREATE FEEDBACK ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ======================================================
// GET ALL FEEDBACK
// ======================================================
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("feedback")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    return res.json({
      success: true,
      count: data?.length || 0,
      feedbacks: data,
    });
  } catch (error) {
    console.error("❌ GET FEEDBACK ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ======================================================
// AI ANALYSIS
// ======================================================
router.get("/analysis", async (req, res, next) => {
  try {
    if (!getFeedbackAnalysis) {
      return res.status(500).json({
        success: false,
        message: "AI analysis controller missing",
      });
    }

    return await getFeedbackAnalysis(req, res, next);
  } catch (error) {
    console.error("❌ ANALYSIS ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ======================================================
// EXPORT (CRITICAL)
// ======================================================
module.exports = router;