const express = require("express");
const router = express.Router();

const Chat = require("../models/Chat");

// ============================
// GET CHAT HISTORY
// ============================
router.get("/:userId", async (req, res) => {
  try {
    const userId = Number(req.params.userId);

    const chats = await Chat.findAll({
      where: { userId },
      order: [["createdAt", "ASC"]]
    });

    return res.status(200).json({
      success: true,
      count: chats.length,
      chats
    });

  } catch (error) {
    // ❌ Removed console.log (production unsafe)

    return res.status(500).json({
      success: false,
      message: "Failed to fetch chats"
    });
  }
});

module.exports = router;