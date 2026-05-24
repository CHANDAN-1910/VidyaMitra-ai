function generateUnitTest(className, subject, unit) {

  return `
Create a Unit Test for:

Class: ${className}
Subject: ${subject}
Unit: ${unit}

Include:
- 15 MCQs
- 5 short answers
- 3 long answers
- Mix of all chapters
- Board exam style questions
  `;
}

module.exports = generateUnitTest;