const supabase = require("../config/supabase");

// ===============================
// TIME CONSTANTS
// ===============================
const ONE_DAY = 24 * 60 * 60 * 1000;
const SEVEN_DAYS = 7 * ONE_DAY;

// ===============================
// 1. TRACK AI USAGE
// ===============================
exports.trackAiUsage = async (req, res) => {
  try {
    const userId = req.user?.id;

    const { error } = await supabase
      .from("chat")
      .insert([
        {
          user_id: userId,
          message: "AI_USAGE_EVENT",
          created_at: new Date().toISOString(),
        },
      ]);

    if (error) throw error;

    return res.json({
      success: true,
      message: "AI usage tracked",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// 2. USER ANALYTICS (INDIVIDUAL)
// ===============================
exports.getUserAnalytics = async (req, res) => {
  try {
    const userId = req.params.userId;

    // total chats
    const { count: totalChats, error: err1 } = await supabase
      .from("chat")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId);

    if (err1) throw err1;

    // last 7 days chats
    const sevenDaysAgo = new Date(Date.now() - SEVEN_DAYS).toISOString();

    const { count: last7DaysChats, error: err2 } = await supabase
      .from("chat")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId)
      .gte("created_at", sevenDaysAgo);

    if (err2) throw err2;

    return res.json({
      success: true,
      data: {
        userId,
        totalChats: totalChats || 0,
        last7DaysChats: last7DaysChats || 0,
      },
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// 3. ADMIN ANALYTICS (FULL SAAS DASHBOARD)
// ===============================
exports.getAdminAnalytics = async (req, res) => {
  try {

    // ===============================
    // USERS
    // ===============================
    const { count: totalUsers, error: u1 } = await supabase
      .from("users")
      .select("*", { count: "exact", head: true });

    if (u1) throw u1;

    const { count: freeUsers, error: u2 } = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("subscription_plan", "free");

    if (u2) throw u2;

    const { count: paidUsers, error: u3 } = await supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("subscription_plan", "paid");

    if (u3) throw u3;

    // ===============================
    // CHAT USAGE
    // ===============================
    const { count: totalChats, error: c1 } = await supabase
      .from("chat")
      .select("*", { count: "exact", head: true });

    if (c1) throw c1;

    const { count: last24hChats, error: c2 } = await supabase
      .from("chat")
      .select("*", { count: "exact", head: true })
      .gte("created_at", new Date(Date.now() - ONE_DAY).toISOString());

    if (c2) throw c2;

    const { count: last7DaysChats, error: c3 } = await supabase
      .from("chat")
      .select("*", { count: "exact", head: true })
      .gte("created_at", new Date(Date.now() - SEVEN_DAYS).toISOString());

    if (c3) throw c3;

    // ===============================
    // REVENUE MODEL
    // ===============================
    const MONTHLY_PRICE = 1649;

    const monthlyRevenue = (paidUsers || 0) * MONTHLY_PRICE;
    const yearlyRevenue = monthlyRevenue * 12;

    // ===============================
    // RESPONSE
    // ===============================
    return res.json({
      success: true,
      data: {
        users: {
          totalUsers: totalUsers || 0,
          freeUsers: freeUsers || 0,
          paidUsers: paidUsers || 0,
        },
        usage: {
          totalChats: totalChats || 0,
          last24hChats: last24hChats || 0,
          last7DaysChats: last7DaysChats || 0,
        },
        revenue: {
          monthlyRevenue,
          yearlyRevenue,
        },
      },
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};