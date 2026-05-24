const AIUsage =
  require("../models/AIUsage");

const trackUsage = async ({
  userId,
  promptTokens,
  responseTokens,
  feature
}) => {

  const totalTokens =
    promptTokens + responseTokens;

  // EXAMPLE COST CALCULATION
  const totalCost =
    totalTokens * 0.00001;

  await AIUsage.create({

    userId,

    promptTokens,

    responseTokens,

    totalCost,

    feature

  });

};

module.exports = trackUsage;