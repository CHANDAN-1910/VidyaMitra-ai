const express =
  require("express");

const router =
  express.Router();

// =======================
// HEALTH CHECK ROUTE
// =======================
router.get(
  "/health",
  (req, res) => {

    res.status(200).json({

      success: true,

      message:
        "🚀 VidyaMitra AI Backend Healthy",

      status: "OK",

      uptime:
        process.uptime(),

      timestamp:
        new Date().toISOString()

    });

  }
);

// =======================
// ROOT API CHECK
// =======================
router.get(
  "/",
  (req, res) => {

    res.status(200).json({

      success: true,

      message:
        "🚀 VidyaMitra AI API Working"

    });

  }
);

module.exports = router;