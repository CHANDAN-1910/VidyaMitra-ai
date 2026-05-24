const { saveMemory } =
  require("../services/memoryService");

exports.updateMemory = async (req, res) => {

  try {

    const { key, value } = req.body;

    const userId = req.user.id;

    await saveMemory(userId, key, value);

    res.json({
      success: true,
      message: "Memory updated"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};