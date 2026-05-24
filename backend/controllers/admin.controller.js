const User = require("../models/user");
const Chat = require("../models/chat");

// ======================================
// GET ADMIN STATS (SAAS ANALYTICS)
// ======================================
exports.getAdminStats = async (req, res) => {

  try {

    // ==================================
    // TOTAL USERS
    // ==================================
    const totalUsers = await User.countDocuments();

    // ==================================
    // FREE USERS
    // ==================================
    const freeUsers = await User.countDocuments({
      "subscription.plan": "free"
    });

    // ==================================
    // PAID USERS
    // ==================================
    const paidUsers = await User.countDocuments({
      "subscription.plan": "paid"
    });

    // ==================================
    // TOTAL CHATS
    // ==================================
    const totalChats = await Chat.countDocuments();

    // ==================================
    // LAST 24 HOURS CHATS
    // ==================================
    const last24hChats = await Chat.countDocuments({
      createdAt: {
        $gte: new Date(Date.now() - 24 * 60 * 60 * 1000)
      }
    });

    // ==================================
    // ACTIVE USERS (unique users in chats)
    // ==================================
    const activeUsersList = await Chat.distinct("userId");
    const activeUsers = activeUsersList.length;

    // ==================================
    // MOST USED FEATURE (STATIC NOW)
    // (Later upgrade with analytics tracking table)
    // ==================================
    const mostUsedFeature = "AI Chat Tutor";

    // ==================================
    // PLAN PRICE (CENTRAL CONSTANT)
    // ==================================
    const MONTHLY_PRICE = 1649;

    // ==================================
    // ESTIMATED MONTHLY REVENUE
    // ==================================
    const estimatedMonthlyRevenue = paidUsers * MONTHLY_PRICE;

    // ==================================
    // RESPONSE
    // ==================================
    return res.status(200).json({

      success: true,

      data: {

        totalUsers,
        freeUsers,
        paidUsers,

        totalChats,
        last24hChats,

        activeUsers,

        mostUsedFeature,

        // 💰 REVENUE METRICS
        estimatedMonthlyRevenue

      }

    });

  } catch (error) {

    console.log("Admin Stats Error:", error);

    return res.status(500).json({

      success: false,
      message: "Failed to fetch admin stats",
      error: error.message

    });
  }
};