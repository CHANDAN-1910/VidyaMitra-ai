const express = require("express");

const router = express.Router();

// ============================================
// CREATE FEATURE REQUEST
// ============================================
router.post("/", async (req, res) => {

  try {

    res.status(201).json({
      success: true,
      message:
        "Feature request created",
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message:
        err.message,
    });
  }
});

// ============================================
// GET FEATURE REQUESTS
// ============================================
router.get("/", async (req, res) => {

  try {

    res.status(200).json({
      success: true,
      data: [],
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message:
        err.message,
    });
  }
});

module.exports = router;