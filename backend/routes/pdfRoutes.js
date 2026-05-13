const express = require("express");
const router = express.Router();

const multer = require("multer");
const pdfParse = require("pdf-parse");
const fs = require("fs");

const generateAIResponse =
  require("../services/aiService");

const logger =
  require("../utils/logger");

// ==========================
// FILE STORAGE
// ==========================
const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
        "-" +
        file.originalname
    );
  }
});

const upload = multer({ storage });

// ==========================
// PDF UPLOAD + AI ANALYSIS
// ==========================
router.post(
  "/upload",
  upload.single("pdf"),

  async (req, res) => {

    try {

      if (!req.file) {

        logger.error(
          "No PDF uploaded"
        );

        return res.status(400).json({
          success: false,
          message: "No PDF uploaded"
        });
      }

      // Read PDF file
      const dataBuffer =
        fs.readFileSync(
          req.file.path
        );

      // Extract text
      const pdfData =
        await pdfParse(dataBuffer);

      const extractedText =
        pdfData.text.slice(0, 4000);

      // AI Prompt
      const prompt = `
Explain these study notes in simple student-friendly language:

${extractedText}
`;

      // AI Response
      const aiResponse =
        await generateAIResponse(
          prompt
        );

      logger.success(
        "PDF processed successfully"
      );

      return res.status(200).json({
        success: true,
        extractedText,
        aiExplanation: aiResponse
      });

    } catch (error) {

      logger.error(
        `PDF ERROR: ${error.message}`
      );

      return res.status(500).json({
        success: false,
        message:
          "PDF processing failed"
      });
    }
  }
);

module.exports = router;