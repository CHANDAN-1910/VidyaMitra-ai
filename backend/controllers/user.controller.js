const User = require("../models/User");

// 👤 GET USER PROFILE (OPTIMIZED RESPONSE)
exports.getUserProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      plan: user.plan,
      credits: user.credits,
      referralCode: user.referralCode,
      referralCount: user.referralCount
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error",
      error: error.message
    });

  }
};