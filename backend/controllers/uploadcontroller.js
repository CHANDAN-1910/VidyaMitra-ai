const uploadToCloudinary =
  require("../services/uploadService");

exports.uploadImage = async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    const result =
      await uploadToCloudinary(req.file.path);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        message: result.error
      });
    }

    res.json({
      success: true,
      message: "File uploaded successfully",
      url: result.url,
      public_id: result.public_id
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};