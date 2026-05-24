const { createCanvas } = require("canvas");
const fs = require("fs");
const path = require("path");

// ensure folder exists
const slideDir =
  path.join(__dirname, "../generated/slides");

if (!fs.existsSync(slideDir)) {
  fs.mkdirSync(slideDir, { recursive: true });
}

function createSlide(text, fileName) {

  const canvas = createCanvas(1280, 720);
  const ctx = canvas.getContext("2d");

  // background
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, 1280, 720);

  // text styling
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 50px Arial";
  ctx.textAlign = "center";

  // wrap text (important fix)
  const words = text.split(" ");
  let line = "";
  let y = 300;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";

    if (testLine.length > 25) {
      ctx.fillText(line, 640, y);
      line = words[i] + " ";
      y += 60;
    } else {
      line = testLine;
    }
  }

  ctx.fillText(line, 640, y);

  const buffer = canvas.toBuffer("image/png");

  const filePath =
    path.join(slideDir, fileName);

  fs.writeFileSync(filePath, buffer);

  return filePath;
}

module.exports = createSlide;