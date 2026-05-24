const express = require("express");
const router = express.Router();

const controller = require("../controllers/schoolController");

/**
 * ======================================
 * TEST ROUTE (CHECK IF ROUTES WORKING)
 * ======================================
 */
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🏫 School routes working successfully",
  });
});

/**
 * ======================================
 * SCHOOL ROUTES
 * ======================================
 */

// 🏫 CREATE SCHOOL
router.post("/create", controller.createSchool);

/**
 * Body:
 * {
 *   name,
 *   district,
 *   principalName,
 *   state
 * }
 */

// 👨‍🏫 ADD TEACHER
router.post("/teacher", controller.addTeacher);

/**
 * Body:
 * {
 *   name,
 *   email,
 *   subject,
 *   classes,
 *   schoolId
 * }
 */

// 👨‍🎓 ADD STUDENT
router.post("/student", controller.addStudent);

/**
 * Body:
 * {
 *   name,
 *   class,
 *   rollNumber,
 *   schoolId
 * }
 */

// 📊 SCHOOL DASHBOARD
router.get("/dashboard/:id", controller.getDashboard);

/**
 * Params:
 * id = schoolId
 */

module.exports = router;