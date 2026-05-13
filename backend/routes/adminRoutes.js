const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// Admin Route
router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("admin"),

  (req, res) => {

    res.status(200).json({
      message: "Welcome Admin 👑"
    });

  }
);

module.exports = router;