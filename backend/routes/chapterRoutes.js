const express = require("express");
const router = express.Router();

// Controllers
const {
  saveQuizScore,
  incrementRevision
} = require("../controllers/chapterController");

// 📊 Save quiz score
router.post("/quiz-score", saveQuizScore);

// 🔁 Increment revision count
router.post("/increment-revision", incrementRevision);

module.exports = router;