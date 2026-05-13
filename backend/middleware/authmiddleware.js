const jwt = require("jsonwebtoken");

// ==============================
// AUTH MIDDLEWARE (PROTECT ROUTES)
// ==============================
const protect = (req, res, next) => {
  try {
    let token;

    // Check Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // If no token found
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, no token provided"
      });
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Attach user info to request
    req.user = decoded;

    next();

  } catch (error) {

    // ❌ REMOVE console.log in production
    // console.log("JWT Error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Token invalid or expired"
    });
  }
};

module.exports = protect;