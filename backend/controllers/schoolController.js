const School = require("../models/School");
const Teacher = require("../models/Teacher");
const Student = require("../models/Student");

// CREATE SCHOOL
exports.createSchool = async (req, res) => {

  const school =
    await School.create(req.body);

  res.json({
    success: true,
    school
  });

};

// ADD TEACHER
exports.addTeacher = async (req, res) => {

  const teacher =
    await Teacher.create(req.body);

  await School.findByIdAndUpdate(
    req.body.schoolId,
    {
      $push: { teachers: teacher._id }
    }
  );

  res.json({
    success: true,
    teacher
  });

};

// ADD STUDENT
exports.addStudent = async (req, res) => {

  const student =
    await Student.create(req.body);

  await School.findByIdAndUpdate(
    req.body.schoolId,
    {
      $push: { students: student._id }
    }
  );

  res.json({
    success: true,
    student
  });

};

// GET SCHOOL DASHBOARD
exports.getDashboard = async (req, res) => {

  const school =
    await School.findById(
      req.params.id
    );

  const students =
    await Student.find({
      schoolId: req.params.id
    });

  const teachers =
    await Teacher.find({
      schoolId: req.params.id
    });

  res.json({
    school,
    totalStudents: students.length,
    totalTeachers: teachers.length
  });

};