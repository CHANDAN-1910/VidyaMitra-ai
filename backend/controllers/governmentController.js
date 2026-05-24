const District =
  require("../models/District");

const GovernmentOfficer =
  require("../models/GovernmentOfficer");

const SchoolApproval =
  require("../models/SchoolApproval");

const EducationReport =
  require("../models/EducationReport");

// ======================================================
// CREATE DISTRICT
// ======================================================

const createDistrict =
  async (req, res) => {

    try {

      const district =
        await District.create(
          req.body
        );

      res.status(201).json({
        success: true,
        district,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }

  };

// ======================================================
// ADD GOVERNMENT OFFICER
// ======================================================

const addOfficer =
  async (req, res) => {

    try {

      const officer =
        await GovernmentOfficer.create(
          req.body
        );

      res.status(201).json({
        success: true,
        officer,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }

  };

// ======================================================
// APPROVE SCHOOL
// ======================================================

const approveSchool =
  async (req, res) => {

    try {

      const approval =
        await SchoolApproval.create({

          schoolId:
            req.body.schoolId,

          approved: true,

          approvedBy:
            req.body.officerId,

          approvedAt:
            new Date(),

        });

      res.status(201).json({
        success: true,
        approval,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }

  };

// ======================================================
// GENERATE REPORT
// ======================================================

const generateReport =
  async (req, res) => {

    try {

      const report =
        await EducationReport.create({

          district:
            req.body.district,

          totalSchools: 120,

          totalTeachers: 850,

          totalStudents: 15000,

        });

      res.status(201).json({
        success: true,
        report,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }

  };

// ======================================================
// EXPORTS
// ======================================================

module.exports = {

  createDistrict,

  addOfficer,

  approveSchool,

  generateReport,

};