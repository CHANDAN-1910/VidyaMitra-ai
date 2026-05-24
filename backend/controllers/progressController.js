const {
  updateProgress
} = require("../services/progressService");

exports.updateUserProgress = async (req, res) => {

  const {
    userId,
    subject,
    chapterCompleted,
    score
  } = req.body;

  const updated =
    await updateProgress(
      userId,
      subject,
      chapterCompleted,
      score
    );

  res.json({
    success: true,
    updated
  });

};