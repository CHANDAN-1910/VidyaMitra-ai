const express = require("express");

const router = express.Router();

const controller =
  require(
    "../controllers/nationalController"
  );

// CREATE BOARD
router.post(
  "/board",
  controller.createBoard
);

// ADD LANGUAGE
router.post(
  "/language",
  controller.addLanguage
);

// ADD SYLLABUS
router.post(
  "/syllabus",
  controller.addSyllabus
);

// ANALYTICS
router.get(
  "/analytics",
  controller.getAnalytics
);

// TRANSLATE
router.post(
  "/translate",
  controller.translate
);

module.exports = router;