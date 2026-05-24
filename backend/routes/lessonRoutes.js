const express = require("express");
const router = express.Router();

const generateLessonAudio =
  require("../services/voiceLessonService");

router.post("/generate-audio", async (req, res) => {

  const { className, subject, chapter } = req.body;

  const result = await generateLessonAudio({
    className,
    subject,
    chapter
  });

  res.json(result);
});

module.exports = router;