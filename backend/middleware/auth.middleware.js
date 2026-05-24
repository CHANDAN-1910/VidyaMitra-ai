const jwt = require("jsonwebtoken");

// ==============================
// AUTH MIDDLEWARE (PROTECT ROUTES)
// ==============================
const protect = (req, res, next) => {

  try {

    let token;

    // ==============================
    // 1. CHECK AUTH HEADER (Bearer token)
    // ==============================
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // ==============================
    // 2. IF NO TOKEN → BLOCK ACCESS
    // ==============================
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, no token provided"
      });
    }

    // ==============================
    // 3. VERIFY TOKEN
    // ==============================
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // ==============================
    // 4. ATTACH USER DATA TO REQUEST
    // ==============================
    req.user = decoded;

    next();

  } catch (error) {

    // In production, avoid logging sensitive errors
    return res.status(401).json({
      success: false,
      message: "Token invalid or expired"
    });
  }
};

module.exports = protect;