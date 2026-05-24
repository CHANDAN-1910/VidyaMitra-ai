const fs = require("fs");

const chapters =
  JSON.parse(
    fs.readFileSync(
      "./data/ap-board/class6/maths/chapters.json",
      "utf-8"
    )
  );

console.log(chapters);