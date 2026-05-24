const express = require("express");
const router = express.Router();

// ===============================
// SERVICES
// ===============================
const generateCourse =
  require("../services/courseGenerator");

// ===============================
// MODELS
// ===============================
const Course =
  require("../models/Course");

// ===============================
// UTILS
// ===============================
const calculateScore =
  require("../utils/courseRanker");

const getBadge =
  require("../utils/badgeSystem");

// ======================================================
// TEST ROUTE (SAFE DEBUG ROUTE)
// ======================================================
router.get("/", (req, res) => {
  res.send("🚀 Course routes working");
});


// ======================================================
// AI COURSE GENERATION ROUTE
// ======================================================
router.post("/generate", async (req, res) => {

  try {

    const { topic, level } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required"
      });
    }

    const courseLevel = level || "beginner";

    const result = await generateCourse(
      topic,
      courseLevel
    );

    const savedCourse = await Course.create({
      title: result.title || topic,
      description: result.description || "",
      lessons: result.lessons || [],
      rating: 0,
      totalReviews: 0,
      verifiedPurchasesRate: 0,
      views: 0,
      enrolledCount: 0,
      difficulty: courseLevel,
      tags: result.tags || []
    });

    const badge = getBadge(savedCourse);

    return res.status(200).json({
      success: true,
      course: savedCourse,
      badge
    });

  } catch (error) {

    console.error("❌ Course Generation Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate course",
      error: error.message
    });
  }
});


// ======================================================
// 🔍 BASIC SEARCH API
// ======================================================
router.get("/search", async (req, res) => {

  try {

    const {
      query,
      difficulty,
      minPrice,
      maxPrice,
      rating
    } = req.query;

    let filter = {};

    // TEXT SEARCH
    if (query) {
      filter.$or = [
        {
          title: {
            $regex: query,
            $options: "i"
          }
        },
        {
          tags: {
            $in: [new RegExp(query, "i")]
          }
        }
      ];
    }

    // DIFFICULTY FILTER
    if (difficulty) {
      filter.difficulty = difficulty;
    }

    // PRICE FILTER
    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    // RATING FILTER
    if (rating) {
      filter.rating = {
        $gte: Number(rating)
      };
    }

    const courses =
      await Course.find(filter);

    return res.status(200).json({
      success: true,
      total: courses.length,
      courses
    });

  } catch (error) {

    console.error("❌ Search Error:", error);

    return res.status(500).json({
      success: false,
      message: "Course search failed",
      error: error.message
    });
  }
});


// ======================================================
// 📊 TOP RANKED COURSES
// ======================================================
router.get("/top", async (req, res) => {

  try {

    const courses =
      await Course.find();

    const ranked = courses
      .map(course => {

        const score =
          calculateScore(course);

        const badge =
          getBadge(course);

        return {
          ...course._doc,
          score,
          badge
        };

      })
      .sort((a, b) =>
        b.score - a.score
      )
      .slice(0, 10);

    return res.status(200).json({
      success: true,
      total: ranked.length,
      courses: ranked
    });

  } catch (error) {

    console.error("❌ Course Ranking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch ranked courses",
      error: error.message
    });
  }
});


// ======================================================
// 🔥 TRENDING COURSES API
// ======================================================
router.get("/trending", async (req, res) => {

  try {

    const courses =
      await Course.find()
        .sort({
          views: -1,
          enrolledCount: -1,
          rating: -1
        })
        .limit(10);

    return res.status(200).json({
      success: true,
      total: courses.length,
      courses
    });

  } catch (error) {

    console.error("❌ Trending Courses Error:", error);

    return res.status(500).json({
      success: false,
      message: "Error fetching trending courses",
      error: error.message
    });
  }
});


// ======================================================
// EXPORT
// ======================================================
module.exports = router;