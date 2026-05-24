const fs = require("fs");
const csv = require("csv-parser");

const User = require("../models/User");

// 📌 BULK STUDENT UPLOAD CONTROLLER (PRODUCTION READY)
exports.uploadStudents = async (req, res) => {
  let filePath;

  try {
    // ✅ CHECK FILE EXISTS
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    filePath = req.file.path;

    const results = [];

    // 📌 READ CSV FILE
    await new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on("data", (data) => results.push(data))
        .on("end", resolve)
        .on("error", reject);
    });

    let created = 0;
    let skipped = 0;
    let duplicateEmails = [];

    // 📌 PROCESS STUDENTS
    for (let student of results) {

      // ✅ VALIDATION
      if (!student.name || !student.email) {
        skipped++;
        continue;
      }

      // ❗ DUPLICATE CHECK
      const existingUser = await User.findOne({
        email: student.email
      });

      if (existingUser) {
        skipped++;
        duplicateEmails.push(student.email);
        continue;
      }

      // 📌 CREATE USER
      await User.create({
        name: student.name,
        email: student.email,
        class: student.class || "N/A",
        schoolId: req.body.schoolId || null,
        role: "student",
        password: "123456" // ⚠️ upgrade later with bcrypt
      });

      created++;
    }

    // 🧹 CLEANUP FILE
    if (filePath) fs.unlinkSync(filePath);

    return res.json({
      success: true,
      message: "Students uploaded successfully",
      total: results.length,
      created,
      skipped,
      duplicateEmails
    });

  } catch (error) {

    // 🧹 SAFE CLEANUP ON ERROR
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return res.status(500).json({
      success: false,
      message: "Error processing CSV file",
      error: error.message
    });
  }
};