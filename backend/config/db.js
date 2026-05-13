const { Sequelize } = require("sequelize");
const logger = require("../utils/logger"); // 👈 use safe logger (recommended)

// =========================
// LOAD ENV VARIABLE
// =========================
const DB_URL = process.env.SUPABASE_DB_URL;

// =========================
// SAFETY CHECK
// =========================
if (!DB_URL) {
  throw new Error(
    "❌ SUPABASE_DB_URL is missing in .env file"
  );
}

// =========================
// SEQUELIZE CONNECTION
// =========================
const sequelize = new Sequelize(DB_URL, {
  dialect: "postgres",

  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },

  logging: false // ❌ disables SQL logs in production
});

// =========================
// CONNECT FUNCTION
// =========================
const connectDB = async () => {
  try {
    await sequelize.authenticate();

    // ✅ production-safe log
    if (process.env.NODE_ENV !== "production") {
      logger.success("Supabase PostgreSQL Connected 🚀");
    }

  } catch (error) {
    // ❌ safe error logging (no console.log)
    logger.error(`DB Connection Error: ${error.message}`);

    // optional: stop server in critical failure
    process.exit(1);
  }
};

// =========================
// EXPORT
// =========================
module.exports = {
  sequelize,
  connectDB
};