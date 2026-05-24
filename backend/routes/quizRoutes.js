const express = require("express");
const router = express.Router();

const {
  generateQuiz,
  saveQuizResult
} = require("../controllers/quizController");

// GENERATE QUIZ
router.post("/generate", generateQuiz);

// SAVE QUIZ RESULT
router.post("/save-result", saveQuizResult);

module.exports = router;