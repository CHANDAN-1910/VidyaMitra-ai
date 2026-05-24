const express = require("express");
const router = express.Router();

const examController =
  require("../controllers/examController");

// ======================================================
// EXAM ROUTES
// ======================================================

// CREATE EXAM (AI or manual later)
router.post(
  "/create",
  examController.createExam
);

// GENERATE EXAM (AI)
router.post(
  "/generate",
  examController.generateExam
);

// GET EXAM BY ID
router.get(
  "/:id",
  examController.getExam
);

// SUBMIT EXAM + AUTO EVALUATION
router.post(
  "/submit",
  examController.submitExam
);

module.exports = router;