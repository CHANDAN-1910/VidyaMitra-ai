const optimizePrompt = (prompt) => {

  return `
Explain shortly and clearly:

${prompt}

Use:
- short answers
- simple points
- no extra text
  `;
};

module.exports = optimizePrompt;