const express = require("express");
const router = express.Router();

router.get("/profile", (req, res) => {
  res.json({
    message: "PROFILE WORKS"
  });
});

module.exports = router;