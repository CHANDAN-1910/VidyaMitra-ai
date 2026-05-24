const express =
  require("express");

const router =
  express.Router();

const controller =
  require(
    "../controllers/globalController"
  );

// CREATE COUNTRY
router.post(
  "/country",
  controller.createCountry
);

// GET COUNTRIES
router.get(
  "/countries",
  controller.getCountries
);

// CREATE CURRICULUM
router.post(
  "/curriculum",
  controller.createCurriculum
);

// GET CURRICULUMS
router.get(
  "/curriculums",
  controller.getCurriculums
);

// ADD SUBSCRIPTION
router.post(
  "/subscription",
  controller.addSubscription
);

// GET ANALYTICS
router.get(
  "/analytics",
  controller.getAnalytics
);

module.exports = router;