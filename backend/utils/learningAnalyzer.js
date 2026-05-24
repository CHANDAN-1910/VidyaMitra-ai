// ======================================
// LEARNING ANALYZER UTILITY
// Detect weak chapters based on score
// ======================================

function detectWeakChapter(score, total) {

  const percentage = (score / total) * 100;

  if (percentage < 40) {
    return "weak";
  }

  return "strong";
}

module.exports = {
  detectWeakChapter
};