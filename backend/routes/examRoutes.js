const express = require("express");
const router = express.Router();

// CONTROLLER IMPORT
const examController =
  require("../controllers/examController");

// ==============================
// ROUTES
// ==============================

// CREATE EXAM (AI GENERATED)
router.post(
  "/generate",
  examController.generateExam
);

// SUBMIT EXAM (AUTO EVALUATION)
router.post(
  "/submit",
  examController.submitExam
);

// GET ALL EXAMS (OPTIONAL)
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Exam route working 🚀"
  });
});

module.exports = router;