const Recommendation =
  require("../models/recommendation");

const Exam =
  require("../models/Exam");

const generateRecommendations =
  async (userId) => {

  const exams =
    await Exam.find({ userId });

  let weakSubject = "";

  let lowestScore = 999;

  exams.forEach((exam) => {

    if (exam.totalScore < lowestScore) {

      lowestScore = exam.totalScore;

      weakSubject = exam.subject;
    }

  });

  // CREATE RECOMMENDATION
  if (weakSubject) {

    await Recommendation.create({

      userId,

      type: "study",

      title: `Improve ${weakSubject}`,

      description:
        `Practice more questions in ${weakSubject}`,

      priority: "high"
    });

  }
};

module.exports =
  generateRecommendations;