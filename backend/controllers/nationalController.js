const StateBoard =
  require("../models/StateBoard");

const Language =
  require("../models/Language");

const NationalAnalytics =
  require("../models/NationalAnalytics");

const StateSyllabus =
  require("../models/StateSyllabus");

const translateText =
  require("../services/languageService");

// CREATE BOARD
exports.createBoard =
  async (req, res) => {

    const board =
      await StateBoard.create(
        req.body
      );

    res.json({
      success: true,
      board
    });

};

// ADD LANGUAGE
exports.addLanguage =
  async (req, res) => {

    const language =
      await Language.create(
        req.body
      );

    res.json({
      success: true,
      language
    });

};

// ADD SYLLABUS
exports.addSyllabus =
  async (req, res) => {

    const syllabus =
      await StateSyllabus.create(
        req.body
      );

    res.json({
      success: true,
      syllabus
    });

};

// NATIONAL ANALYTICS
exports.getAnalytics =
  async (req, res) => {

    const analytics =
      await NationalAnalytics.create({

        totalStudents: 500000,

        totalTeachers: 25000,

        totalSchools: 5000,

        activeStates: 10

      });

    res.json({
      success: true,
      analytics
    });

};

// TRANSLATE
exports.translate =
  async (req, res) => {

    const translated =
      translateText(
        req.body.text,
        req.body.language
      );

    res.json({
      success: true,
      translated
    });

};