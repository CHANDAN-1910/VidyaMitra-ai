const Chat = require("../models/Chat");

// ===============================
// GET ANALYTICS CONTROLLER
// ===============================
const getAnalytics = async (req, res) => {
  try {

    const userId = req.params.userId;

    // total chats in system
    const totalChats = await Chat.countDocuments();

    // chats for specific user
    const userChats = await Chat.find({
      userId: userId
    });

    return res.status(200).json({
      success: true,
      totalChats: totalChats,
      userChats: userChats.length
    });

  } catch (error) {

    console.log("Analytics Error:", error);

    return res.status(500).json({
      success: false,
      message: "Analytics error"
    });
  }
};

// ===============================
// IMPORTANT EXPORT (CORRECT WAY)
// ===============================
module.exports = {
  getAnalytics
};