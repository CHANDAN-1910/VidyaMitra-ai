const express = require("express");

const router = express.Router();

const multer = require("multer");

const Tesseract =
  require("tesseract.js");

const generateAIResponse =
  require("../services/aiService");

// (Optional) production logger
const logger =
  require("../utils/logger");

// ==========================
// STORAGE CONFIG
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
// IMAGE DOUBT SOLVER API
// ==========================
router.post(
  "/solve",
  upload.single("image"),

  async (req, res) => {

    try {

      // 1. CHECK FILE
      if (!req.file) {

        return res.status(400).json({
          success: false,
          message:
            "No image uploaded"
        });
      }

      // 2. OCR EXTRACTION
      const result =
        await Tesseract.recognize(
          req.file.path,
          "eng"
        );

      const extractedText =
        result.data.text;

      // (optional log in dev only)
      logger?.info?.(
        "OCR completed"
      );

      // 3. AI PROMPT
      const prompt = `
You are an expert teacher.

Solve and explain this student doubt clearly step by step:

${extractedText}
`;

      // 4. AI RESPONSE
      const aiResponse =
        await generateAIResponse(
          prompt
        );

      // 5. SUCCESS RESPONSE
      return res.status(200).json({
        success: true,
        extractedText,
        aiResponse
      });

    } catch (error) {

      // ❌ OLD BAD WAY:
      // console.log("IMAGE OCR ERROR:", error);

      // ✅ NEW PRODUCTION WAY:
      logger?.error?.(
        "IMAGE OCR ERROR:",
        error.message
      );

      return res.status(500).json({
        success: false,
        message:
          "Image solving failed"
      });
    }
  }
);

module.exports = router;