const express = require("express");

const router = express.Router();

const controller =
  require(
    "../controllers/teacherTrainingController"
  );

// CREATE COURSE
router.post(
  "/course",
  controller.createCourse
);

// GET COURSES
router.get(
  "/courses",
  controller.getCourses
);

// UPDATE PROGRESS
router.post(
  "/progress",
  controller.updateProgress
);

// CERTIFICATE
router.post(
  "/certificate",
  controller.issueCertificate
);

// LESSON PLAN
router.post(
  "/lesson-plan",
  controller.generateLesson
);

module.exports = router;