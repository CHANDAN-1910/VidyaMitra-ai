const express =
  require("express");

const router =
  express.Router();

const controller =
  require(
    "../controllers/investorController"
  );

// CREATE METRICS
router.post(
  "/metrics",
  controller.createMetrics
);

// GET METRICS
router.get(
  "/metrics",
  controller.getMetrics
);

// ADD REVENUE
router.post(
  "/revenue",
  controller.addRevenue
);

// GET REVENUE
router.get(
  "/revenue",
  controller.getRevenue
);

// CREATE UPDATE
router.post(
  "/updates",
  controller.createUpdate
);

// GET UPDATES
router.get(
  "/updates",
  controller.getUpdates
);

module.exports = router;