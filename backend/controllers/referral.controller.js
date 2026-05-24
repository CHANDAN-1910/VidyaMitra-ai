const User = require("../models/User");

// GET USER REFERRAL DATA
exports.getReferralData = async (req, res) => {

  try {

    // safety check
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user"
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,

      referralCode: user.referralCode || null,
      referralCount: user.referralCount || 0,
      credits: user.credits || 0,

      // optional useful info for frontend
      referredBy: user.referredBy || null
    });

  } catch (error) {

    console.error("Referral Controller Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });

  }
};