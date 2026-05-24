const express = require("express");

const router = express.Router();

// TEST AI ROUTE
router.get("/", (req, res) => {

  res.json({
    success: true,
    message: "✅ Test AI route working",
  });

});

module.exports = router;