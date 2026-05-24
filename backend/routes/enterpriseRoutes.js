const express =
  require("express");

const router =
  express.Router();

const controller =
  require(
    "../controllers/enterpriseController"
  );

// CREATE ORGANIZATION
router.post(
  "/organization",
  controller.createOrganization
);

// GET ORGANIZATIONS
router.get(
  "/organizations",
  controller.getOrganizations
);

// ADD TEACHER
router.post(
  "/teacher",
  controller.addTeacher
);

// ADD STUDENT
router.post(
  "/student",
  controller.addStudent
);

// ADD SUBSCRIPTION
router.post(
  "/subscription",
  controller.addSubscription
);

// GET SUBSCRIPTIONS
router.get(
  "/subscriptions",
  controller.getSubscriptions
);

module.exports = router;