const Recommendation =
  require("../models/recommendation");

const generateRecommendations =
  require("../services/recommendationService");

exports.generate =
  async (req, res) => {

  try {

    await generateRecommendations(
      req.user.id
    );

    res.json({
      success: true,
      message: "Recommendations generated"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.getRecommendations =
  async (req, res) => {

  const recommendations =
    await Recommendation.find({
      userId: req.user.id
    });

  res.json(recommendations);
};