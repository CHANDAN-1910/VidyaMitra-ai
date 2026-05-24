const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);

const pool = require("./db");

// 🔥 SAFETY CHECK
if (!process.env.SESSION_SECRET) {
  throw new Error("❌ SESSION_SECRET is missing in .env file");
}

if (!process.env.SUPABASE_DB_URL) {
  throw new Error("❌ SUPABASE_DB_URL is missing in .env file");
}

const sessionConfig = session({
  secret: process.env.SESSION_SECRET,

  resave: false,

  saveUninitialized: false,

  store: new pgSession({
    pool: pool,
    tableName: "session",
    createTableIfMissing: true, // ✅ important fix
  }),

  cookie: {
    secure: process.env.NODE_ENV === "production",

    httpOnly: true,

    sameSite:
      process.env.NODE_ENV === "production" ? "none" : "lax",

    maxAge: 24 * 60 * 60 * 1000,
  },
});

module.exports = sessionConfig;