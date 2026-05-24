const User = require("../models/user");

const checkSubscription = async (req, res, next) => {

  try {

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // FREE PLAN BLOCK
    if (user.subscription?.plan === "free") {
      return res.status(403).json({
        message: "Upgrade to access this feature"
      });
    }

    next();

  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

module.exports = checkSubscription;