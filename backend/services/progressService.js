const Progress = require("../models/Progress");

// ======================================================
// STEP 69.9.2 — UPDATE PROGRESS LOGIC
// ======================================================
async function updateProgress(
  userId,
  subject,
  chapterCompleted,
  score
) {
  const progress =
    await Progress.findOne({ userId });

  if (!progress) {
    throw new Error("Progress not found");
  }

  // -----------------------------
  // Update chapter completion
  // -----------------------------
  if (chapterCompleted) {
    progress.chaptersCompleted =
      (progress.chaptersCompleted || 0) + 1;
  }

  // -----------------------------
  // Update quiz scores
  // -----------------------------
  if (!progress.quizScores) {
    progress.quizScores = [];
  }

  progress.quizScores.push(score);

  // -----------------------------
  // Track weak subjects
  // -----------------------------
  if (score < 50 && subject) {
    if (!progress.weakSubjects) {
      progress.weakSubjects = [];
    }

    if (!progress.weakSubjects.includes(subject)) {
      progress.weakSubjects.push(subject);
    }
  }

  // -----------------------------
  // Update timestamp
  // -----------------------------
  progress.updatedAt = new Date();

  await progress.save();

  return progress;
}

// ======================================================
// STEP 69.9.2 (EXTENSION) — COMPLETION RATE CALCULATOR
// ======================================================
function calculateCompletionRate(
  completedLessons,
  totalLessons
) {
  if (!totalLessons || totalLessons === 0) {
    return 0;
  }

  const rate =
    (completedLessons / totalLessons) * 100;

  return parseFloat(rate.toFixed(2));
}

// ======================================================
// EXPORTS
// ======================================================
module.exports = {
  updateProgress,
  calculateCompletionRate
};