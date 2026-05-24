function calculatePerformance(scores) {

  const avg =
    scores.reduce((a, b) => a + b, 0)
    / scores.length;

  return avg;
}