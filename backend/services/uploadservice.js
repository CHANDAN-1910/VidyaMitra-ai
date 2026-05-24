// =====================================
// CLOUDINARY UPLOAD SERVICE
// =====================================

const cloudinary = require("../config/cloudinary");

/**
 * Upload file to Cloudinary
 * @param {string} filePath - Local file path (from multer)
 * @returns {object} uploaded file data
 */

const uploadToCloudinary = async (filePath) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: "vidyamitra-ai", // keeps files organized
      resource_type: "auto" // supports images, pdf, videos
    });

    return {
      success: true,
      url: result.secure_url,
      public_id: result.public_id
    };

  } catch (error) {
    console.error("Cloudinary Upload Error:", error);

    return {
      success: false,
      error: error.message
    };
  }
};

module.exports = uploadToCloudinary;