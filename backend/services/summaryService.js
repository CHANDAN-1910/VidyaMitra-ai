function generateSummary(chapterText) {

  return `
Key Points:
1. ${chapterText.slice(0, 120)}
2. Important concept explanation
3. Real-life example
4. Quick revision notes
  `;
}

module.exports = generateSummary;