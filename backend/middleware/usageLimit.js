const pool = require("../config/db");

// =====================================================
// USAGE LIMIT MIDDLEWARE
// =====================================================

const usageLimit = async (req, res, next) => {
  try {
    const userId = req.user?.id; // from auth middleware

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user"
      });
    }

    // =====================================================
    // GET USER FROM POSTGRES (SUPABASE)
    // =====================================================
    const result = await pool.query(
      "SELECT * FROM users WHERE id = $1",
      [userId]
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // =====================================================
    // LIMIT CHECK LOGIC (YOUR ORIGINAL IDEA)
    // =====================================================
    if (
      user.daily_usage >= 5 &&
      user.plan === "free"
    ) {
      return res.status(403).json({
        success: false,
        message: "Daily limit reached. Upgrade to continue."
      });
    }

    // =====================================================
    // INCREMENT USAGE
    // =====================================================
    await pool.query(
      "UPDATE users SET daily_usage = daily_usage + 1 WHERE id = $1",
      [userId]
    );

    next();

  } catch (error) {
    console.error("Usage Limit Error:", error);

    res.status(500).json({
      success: false,
      message: "Usage limit system error"
    });
  }
};

module.exports = usageLimit;