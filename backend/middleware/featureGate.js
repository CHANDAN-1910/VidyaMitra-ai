function featureGate(feature) {

  return (req, res, next) => {

    const user = req.user;

    // PREMIUM CHECK
    if (user.plan !== "premium") {

      return res.status(403).json({
        success: false,
        message: `${feature} is available only for premium users`,
        upgrade: true
      });

    }

    next();
  };

}

module.exports = featureGate;