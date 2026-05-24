const TeacherCourse =
  require("../models/TeacherCourse");

const TeacherProgress =
  require("../models/TeacherProgress");

const Certificate =
  require("../models/Certificate");

const generateLessonPlan =
  require("../services/lessonPlanService");

// CREATE COURSE
exports.createCourse =
  async (req, res) => {

    const course =
      await TeacherCourse.create(
        req.body
      );

    res.json({
      success: true,
      course
    });

};

// GET COURSES
exports.getCourses =
  async (req, res) => {

    const courses =
      await TeacherCourse.find();

    res.json({
      success: true,
      courses
    });

};

// UPDATE PROGRESS
exports.updateProgress =
  async (req, res) => {

    const progress =
      await TeacherProgress.create(
        req.body
      );

    res.json({
      success: true,
      progress
    });

};

// ISSUE CERTIFICATE
exports.issueCertificate =
  async (req, res) => {

    const certificate =
      await Certificate.create({

        teacherId:
          req.body.teacherId,

        courseId:
          req.body.courseId,

        certificateId:
          "CERT-" +
          Date.now()

      });

    res.json({
      success: true,
      certificate
    });

};

// GENERATE LESSON PLAN
exports.generateLesson =
  async (req, res) => {

    const lesson =
      generateLessonPlan(
        req.body
      );

    res.json({
      success: true,
      lesson
    });

};