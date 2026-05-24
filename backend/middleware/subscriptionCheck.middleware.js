const User = require("../models/user");

/**
 * 🧠 Subscription Middleware (VidyaMitra AI)
 * - Validates user
 * - Auto-expires subscription
 * - Enforces plan-based access
 */

const subscriptionCheckMiddleware = async (req, res, next) => {

  try {

    // ✅ STEP 1: CHECK AUTH USER FROM JWT MIDDLEWARE
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - No user token"
      });
    }

    // ✅ STEP 2: FETCH USER FROM DB
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // 🔄 STEP 3: AUTO-EXPIRE SUBSCRIPTION (SAFE CHECK)
    if (
      user.subscription?.plan === "paid" &&
      user.subscription?.currentPeriodEnd &&
      new Date(user.subscription.currentPeriodEnd) < new Date()
    ) {
      user.subscription.plan = "free";
      user.subscription.status = "expired";

      await user.save();
    }

    // 🚫 STEP 4: FREE PLAN LIMIT CHECK (CORE LOGIC)
    if (user.subscription?.plan === "free") {

      // optional safety limit (you can change later)
      const DAILY_LIMIT = 5;

      if (user.dailyUsage >= DAILY_LIMIT) {
        return res.status(403).json({
          success: false,
          message: "🚫 Daily limit reached. Upgrade to Pro."
        });
      }
    }

    // ✅ STEP 5: ATTACH USER TO REQUEST
    req.userData = user;

    next();

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Subscription check failed",
      error: error.message
    });
  }
};

module.exports = subscriptionCheckMiddleware;