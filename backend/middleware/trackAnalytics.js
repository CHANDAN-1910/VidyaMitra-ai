const Analytics =
  require("../models/Analytics");

const trackAnalytics =
  (feature) => {

  return async (req, res, next) => {

    try {

      await Analytics.create({
        eventType: "usage",
        userId: req.user?.id,
        feature
      });

    } catch (err) {
      console.log(err);
    }

    next();
  };
};

module.exports = trackAnalytics;