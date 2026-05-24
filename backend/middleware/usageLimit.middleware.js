const User = require("../models/user");

/**
 * 🚫 Usage Limit Middleware
 * Controls free-plan AI usage limits
 */

const usageLimit = async (req, res, next) => {

  try {

    // ✅ Get user from DB
    const user = await User.findById(req.user.id);

    // ❌ Safety check: user not found
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // 🔄 Safety check: subscription object exists
    if (!user.subscription) {
      user.subscription = {
        plan: "free",
        status: "active"
      };
      await user.save();
    }

    // 🚫 FREE PLAN LIMIT CHECK
    const isFreePlan = user.subscription.plan === "free";

    const hasExceededLimit = user.dailyUsage >= 5;

    if (isFreePlan && hasExceededLimit) {
      return res.status(403).json({
        success: false,
        message: "Daily AI limit reached. Upgrade to continue."
      });
    }

    // ✅ Allow request
    next();

  } catch (error) {

    console.error("Usage Limit Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error in usage limit check",
      error: error.message
    });
  }
};

module.exports = usageLimit;