const getPlanLimits =
  require("../services/planService");

const checkUsageWarning =
  require("../services/usageWarningService");

const Student =
  require("../models/Student");

async function createStudent(req, res) {

  try {

    // 1️⃣ Validate school exists
    if (!req.school || !req.school._id) {
      return res.status(400).json({
        success: false,
        message: "School not found in request"
      });
    }

    // 2️⃣ Get safe plan type
    const schoolPlan =
      req.school.plan || "basic";

    // 3️⃣ Get plan limits
    const limits =
      getPlanLimits(schoolPlan);

    if (!limits) {
      return res.status(500).json({
        success: false,
        message: "Invalid plan configuration"
      });
    }

    // 4️⃣ Count existing students
    const studentCount =
      await Student.countDocuments({
        schoolId: req.school._id
      });

    // 5️⃣ CHECK USAGE WARNING (NEW FEATURE)
    const usageStatus =
      checkUsageWarning(
        studentCount,
        limits.maxStudents
      );

    // 6️⃣ ENFORCE LIMIT (HARD BLOCK)
    if (
      limits.maxStudents !== -1 &&
      studentCount >= limits.maxStudents
    ) {

      return res.status(403).json({
        success: false,
        message:
          "Student limit reached. Upgrade your plan to add more students.",
        currentPlan: schoolPlan,
        maxAllowed: limits.maxStudents,
        usageStatus
      });

    }

    // 7️⃣ CREATE STUDENT
    const student =
      await Student.create({
        ...req.body,
        schoolId: req.school._id
      });

    // 8️⃣ SUCCESS RESPONSE (UI FRIENDLY)
    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      student,
      usageStatus
    });

  } catch (error) {

    console.error("Create student error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });

  }
}

module.exports = createStudent;