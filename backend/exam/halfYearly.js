function generateHalfYearly(className, subject) {

  return `
Create Half-Yearly Exam Paper:

Class: ${className}
Subject: ${subject}

Rules:
- Full syllabus coverage (1st half)
- Board exam pattern
- Time limit: 3 hours
- Include marking scheme
  `;
}

module.exports = generateHalfYearly;