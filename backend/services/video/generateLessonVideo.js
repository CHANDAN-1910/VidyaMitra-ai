const generateSummary =
  require("./summaryService");

const generateVoice =
  require("./ttsService");

const createSlide =
  require("./slideService");

const createVideo =
  require("./videoService");

async function generateLessonVideo(chapterText) {

  // 1. Summary
  const summary =
    generateSummary(chapterText);

  // 2. Voice
  const audio =
    await generateVoice(summary);

  // 3. Slides
  const slides = [
    createSlide("Chapter Title", "s1.png"),
    createSlide("Key Points", "s2.png"),
    createSlide("Example", "s3.png")
  ];

  // 4. Video
  const video =
    await createVideo(
      "s%d.png",
      audio,
      "final.mp4"
    );

  return video;
}

module.exports = generateLessonVideo;