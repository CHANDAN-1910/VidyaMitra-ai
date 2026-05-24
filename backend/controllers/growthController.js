const Waitlist =
  require("../models/Waitlist");

const Referral =
  require("../models/Referral");

const Feedback =
  require("../models/Feedback");

const Notification =
  require("../models/Notification");

// JOIN WAITLIST
exports.joinWaitlist =
  async (req, res) => {

    const user =
      await Waitlist.create(req.body);

    res.json({
      success: true,
      user
    });

};

// CREATE REFERRAL
exports.createReferral =
  async (req, res) => {

    const referral =
      await Referral.create({

        userId: req.body.userId,

        referralCode:
          "VIDYA" +
          Math.floor(
            Math.random() * 10000
          )

      });

    res.json({
      success: true,
      referral
    });

};

// SUBMIT FEEDBACK
exports.submitFeedback =
  async (req, res) => {

    const feedback =
      await Feedback.create(req.body);

    res.json({
      success: true,
      feedback
    });

};

// SEND NOTIFICATION
exports.sendNotification =
  async (req, res) => {

    const notification =
      await Notification.create(
        req.body
      );

    res.json({
      success: true,
      notification
    });

};