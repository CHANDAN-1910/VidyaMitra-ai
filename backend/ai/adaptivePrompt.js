function buildAdaptivePrompt(level, topic) {

  if (level === "weak") {

    return `
You are a very simple teacher.

Explain step by step in very easy language.

Use:
- simple words
- real life examples
- slow explanation

Topic: ${topic}
    `;
  }

  if (level === "average") {

    return `
You are a standard teacher.

Explain clearly with examples.

Topic: ${topic}
    `;
  }

  if (level === "strong") {

    return `
You are an advanced teacher.

Give deep explanation, formulas, and edge cases.

Topic: ${topic}
    `;
  }

}

module.exports = buildAdaptivePrompt;