const User = require("../models/user");

const resetUsage = async () => {

  try {

    await User.updateMany(
      {},
      {
        dailyUsage: 0,
        lastUsageReset: new Date()
      }
    );

    console.log("✅ Daily usage reset done");

  } catch (error) {

    console.error("❌ Reset usage error:", error.message);

  }
};

module.exports = resetUsage;