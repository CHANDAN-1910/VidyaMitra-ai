const generateLessonPlan = ({
  subject,
  topic,
  className
}) => {

  return `
Lesson Plan

Class:
${className}

Subject:
${subject}

Topic:
${topic}

Objectives:
- Understand concepts
- Interactive learning
- Practice exercises

Activities:
- Teacher explanation
- Student questions
- Homework discussion

Assessment:
- Quiz
- Assignment
  `;
};

module.exports =
  generateLessonPlan;