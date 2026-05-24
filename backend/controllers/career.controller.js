const CareerProfile =
  require("../models/CareerProfile");

const generateCareerPlan =
  require("../services/careerService");

exports.createCareerPlan =
  async (req, res) => {

  try {

    const { goal, skills, weakAreas } =
      req.body;

    const aiResponse =
      await generateCareerPlan({
        goal,
        skills,
        weakAreas
      });

    const career =
      await CareerProfile.create({
        userId: req.user.id,
        goal,
        skills,
        weakAreas,
        suggestedRoles: [aiResponse]
      });

    res.json({
      success: true,
      career
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};