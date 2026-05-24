const Notification =
  require("../models/notification");

exports.createNotification = async (req, res) => {

  try {

    const { title, message, type } = req.body;

    const notification =
      await Notification.create({
        userId: req.user.id,
        title,
        message,
        type
      });

    res.json({
      success: true,
      notification
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};