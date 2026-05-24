// ======================================================
// IMPORTS
// ======================================================

const fs = require("fs");
const path = require("path");

// ======================================================
// ENSURE LOG DIRECTORY EXISTS
// ======================================================

const logDir = path.join(__dirname, "../logs");

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// ======================================================
// LOG FILE PATH
// ======================================================

const logFile = path.join(logDir, "server.log");

// ======================================================
// LOGGER MIDDLEWARE
// ======================================================

const logger = (req, res, next) => {
  try {
    const log = `
========================================
TIME: ${new Date().toISOString()}
METHOD: ${req.method}
URL: ${req.originalUrl}
IP: ${req.ip}
USER-AGENT: ${req.headers["user-agent"]}
========================================

`;

    fs.appendFileSync(logFile, log, "utf8");

  } catch (error) {
    // Never crash server due to logging failure
    console.error("Logger Error:", error.message);
  }

  next();
};

// ======================================================
// EXPORT LOGGER
// ======================================================

module.exports = logger;