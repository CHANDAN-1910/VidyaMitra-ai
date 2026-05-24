router.get("/:userId", async (req, res) => {

  const progress =
    await Progress.findOne({
      userId: req.params.userId
    });

  const avgScore =
    calculatePerformance(
      progress.quizScores
    );

  res.json({
    chaptersCompleted:
      progress.chaptersCompleted,

    averageScore: avgScore,

    weakSubjects:
      progress.weakSubjects
  });

});