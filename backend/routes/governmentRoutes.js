const express = require("express");

const router = express.Router();

const controller =
  require(
    "../controllers/governmentController"
  );

// ======================================================
// CREATE DISTRICT
// ======================================================

router.post(
  "/district",
  controller.createDistrict
);

// ======================================================
// ADD OFFICER
// ======================================================

router.post(
  "/officer",
  controller.addOfficer
);

// ======================================================
// APPROVE SCHOOL
// ======================================================

router.post(
  "/approve-school",
  controller.approveSchool
);

// ======================================================
// GENERATE REPORT
// ======================================================

router.post(
  "/report",
  controller.generateReport
);

module.exports = router;