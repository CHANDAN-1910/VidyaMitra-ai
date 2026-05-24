const express = require("express");
const router = express.Router();

const Review = require("../models/Review");
const isVerified = require("../utils/reviewVerification");

// 🧠 CREATE REVIEW
router.post("/", async (req, res) => {
  try {
    const user = req.user; // must come from auth middleware

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user"
      });
    }

    // 🔐 CHECK VERIFICATION
    const verified = isVerified(
      user,
      req.body.courseId
    );

    // ⭐ CREATE REVIEW
    const review = await Review.create({
      userId: user._id || user.id,
      courseId: req.body.courseId,
      rating: req.body.rating,
      comment: req.body.comment,
      verified
    });

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      review
    });

  } catch (error) {
    console.error("Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while creating review"
    });
  }
});

module.exports = router;