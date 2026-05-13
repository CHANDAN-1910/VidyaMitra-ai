const isDev =
  process.env.NODE_ENV !== "production";

const logger = {

  info: (msg) => {
    if (isDev) console.log("ℹ️", msg);
  },

  success: (msg) => {
    if (isDev) console.log("✅", msg);
  },

  error: (msg) => {
    console.error("❌", msg);
  }

};

module.exports = logger;