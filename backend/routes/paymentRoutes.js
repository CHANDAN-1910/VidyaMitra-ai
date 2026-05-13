const express = require("express");

const router = express.Router();

// controller import (MAKE SURE PATH IS CORRECT)
const {
  createCheckout
} = require("../controllers/paymentController");

// route
router.post("/create-checkout", createCheckout);

// IMPORTANT: export ONLY router
module.exports = router;