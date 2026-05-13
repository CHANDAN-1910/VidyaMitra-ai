const usageMap = new Map();

const limitAI = (req, res, next) => {

  const userId =
    req.user?.id || "guest";

  let usage =
    usageMap.get(userId) || 0;

  if (usage >= 20) {

    return res.status(403).json({
      success: false,
      message:
        "AI limit reached. Upgrade plan"
    });
  }

  usageMap.set(userId, usage + 1);

  next();
};

module.exports = limitAI;