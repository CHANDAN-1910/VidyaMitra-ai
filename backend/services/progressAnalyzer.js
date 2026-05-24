// STEP 69.9.4 — DETECT WEAK SUBJECTS

function calculatePerformance(scores) {

  const avg =
    scores.reduce((a, b) => a + b, 0) /
    scores.length;

  return avg;
}

function detectWeakSubject(scores, subject) {

  const avg =
    calculatePerformance(scores);

  if (avg < 50) {
    return subject;
  }

  return null;
}

module.exports = {
  calculatePerformance,
  detectWeakSubject
};