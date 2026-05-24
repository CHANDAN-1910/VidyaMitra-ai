// ======================================================
// AI LIMIT MIDDLEWARE
// ======================================================

module.exports = async (
  req,
  res,
  next
) => {

  try {

    // ======================================================
    // TEMP TEST USER
    // ======================================================

    const user = {

      subscription: {
        plan: "free"
      },

      dailyUsage: 1

    };

    // ATTACH USER TO REQUEST
    req.user = user;

    // ======================================================
    // FREE PLAN DAILY LIMIT CHECK
    // ======================================================

    if (

      user.subscription.plan ===
        "free" &&

      user.dailyUsage >= 5

    ) {

      return res.status(403).json({

        success: false,

        message:
          "Daily AI limit reached"

      });

    }

    // ======================================================
    // CONTINUE REQUEST
    // ======================================================

    next();

  } catch (error) {

    console.log(
      "❌ AI LIMIT ERROR:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "AI middleware error"

    });

  }

};