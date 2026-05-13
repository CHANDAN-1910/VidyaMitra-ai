const express = require("express");
const router = express.Router();

// =========================
// CONTROLLER (MUST BE FUNCTION)
// =========================
const {
  chatWithAI
} = require("../controllers/aiController");

// =========================
// MIDDLEWARES
// =========================
const protect =
  require("../middleware/authMiddleware");

const limitAI =
  require("../middleware/rateLimit");


// =========================
// SAFETY CHECKS (IMPORTANT)
// =========================

// Prevent crash if controller is broken
if (typeof chatWithAI !== "function") {
  throw new Error(
    "❌ chatWithAI is not a function. Check aiController export."
  );
}

// Prevent crash if middleware broken
if (typeof protect !== "function") {
  throw new Error(
    "❌ authMiddleware is not a function"
  );
}

if (typeof limitAI !== "function") {
  throw new Error(
    "❌ rateLimit middleware is not a function"
  );
}


// =========================
// AI CHAT ROUTE
// =========================
router.post(
  "/chat",
  protect,   // JWT authentication
  limitAI,   // AI usage limit
  chatWithAI // AI logic controller
);

module.exports = router;