const pool = require("../config/db");

const resetUsage = async () => {
  await pool.query(
    "UPDATE users SET daily_usage = 0"
  );

  console.log("Daily usage reset done");
};

module.exports = resetUsage;