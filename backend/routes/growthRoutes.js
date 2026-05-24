const express = require("express");
const router = express.Router();

const controller =
  require("../controllers/growthController");

// WAITLIST
router.post(
  "/waitlist",
  controller.joinWaitlist
);

// REFERRAL
router.post(
  "/referral",
  controller.createReferral
);

// FEEDBACK
router.post(
  "/feedback",
  controller.submitFeedback
);

// NOTIFICATION
router.post(
  "/notification",
  controller.sendNotification
);

module.exports = router;