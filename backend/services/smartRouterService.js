const chooseModel = (feature) => {

  // CHEAP MODEL
  if (
    feature === "quiz" ||
    feature === "summary"
  ) {
    return "cheap-model";
  }

  // POWERFUL MODEL
  if (
    feature === "tutor" ||
    feature === "exam"
  ) {
    return "advanced-model";
  }

  return "default-model";
};

module.exports = chooseModel;