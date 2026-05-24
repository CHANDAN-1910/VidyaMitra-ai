const Feedback = require("../models/Feedback");

exports.analyzeFeedback = async () => {

  const feedbacks =
    await Feedback.find();

  const summary = feedbacks.map(f => f.message).join(" ");

  return {
    total: feedbacks.length,
    summary: summary.slice(0, 300),
    suggestion: "Improve UI + Classroom stability + AI speed"
  };

};