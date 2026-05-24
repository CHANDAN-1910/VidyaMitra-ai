const User = require("../models/User");

const applyReferral = async (newUser, referredBy) => {

  const refUser = await User.findOne({
    referralCode: referredBy
  });

  if (refUser) {

    refUser.referralCount += 1;
    refUser.credits += 50;

    await refUser.save();

    newUser.referredBy =
      refUser.referralCode;
  }

};

module.exports = applyReferral;