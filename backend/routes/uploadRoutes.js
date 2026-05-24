// =====================================
// UPLOAD ROUTES
// =====================================

const express = require("express");
const router = express.Router();

const multer = require("multer");

// =====================================
// MULTER CONFIG
// =====================================

// Store files temporarily in "uploads/" folder
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    // unique file name to avoid conflicts
    const uniqueSuffix =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(null, uniqueSuffix + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// =====================================
// CONTROLLER IMPORT
// =====================================

const {
  uploadImage
} = require("../controllers/uploadController");

// =====================================
// ROUTE: IMAGE UPLOAD
// =====================================

router.post(
  "/image",
  upload.single("file"),
  uploadImage
);

module.exports = router;