function generateChapterTest(className, subject, chapter) {

  return `
Create a Chapter Test for:

Class: ${className}
Subject: ${subject}
Chapter: ${chapter}

Include:
- 10 MCQs
- 5 short answers
- 2 long answers
- Answer key
- Difficulty: easy + medium
  `;
}

module.exports = generateChapterTest;