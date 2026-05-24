// backend/middleware/planLimitMiddleware.js

const planLimitMiddleware = async (req, res, next) => {

  const user = req.user; // assuming JWT middleware already attached user

  if (!user) {
    return res.status(401).json({
      message: "Unauthorized user"
    });
  }

  // FREE PLAN LIMIT CHECK
  if (
    user.plan === "free" &&
    user.aiUsage >= 5
  ) {
    return res.status(403).json({
      message: "Daily limit reached",
      upgrade: true
    });
  }

  next(); // allow request
};

module.exports = planLimitMiddleware;