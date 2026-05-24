const express =
  require("express");

const router =
  express.Router();

const controller =
  require(
    "../controllers/stateController"
  );

// CREATE STATE
router.post(
  "/create-state",
  controller.createState
);

// GET STATES
router.get(
  "/states",
  controller.getStates
);

// CREATE SUBJECT
router.post(
  "/create-subject",
  controller.createSubject
);

// CREATE CHAPTER
router.post(
  "/create-chapter",
  controller.createChapter
);

module.exports = router;