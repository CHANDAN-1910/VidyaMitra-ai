const ffmpeg = require("fluent-ffmpeg");

function createVideo(slidesPattern, audioFile, outputFile) {

  return new Promise((resolve, reject) => {

    ffmpeg()
      .addInput(slidesPattern) // slide1.png, slide2.png...
      .inputOptions(["-framerate 1/3"]) // 1 slide per 3 seconds
      .addInput(audioFile)
      .outputOptions([
        "-c:v libx264",
        "-c:a aac",
        "-pix_fmt yuv420p",
        "-shortest"
      ])
      .output(outputFile)
      .on("end", () => resolve(outputFile))
      .on("error", reject)
      .run();

  });

}

module.exports = createVideo;