const cron = require("node-cron");
const { Op } = require("sequelize");

let User, notificationService;

try {
  User = require("../models/User");
  notificationService = require("../services/notificationService");
} catch (err) {
  console.error("❌ Import error in notificationJobs:", err.message);
}

const sendDailyReminder = notificationService?.sendDailyReminder;
const sendExpiryWarning = notificationService?.sendExpiryWarning;

console.log("⏳ Notification Jobs Initialized");

const startJobs = () => {
  try {

    if (!User || !sendDailyReminder || !sendExpiryWarning) {
      console.warn("⚠️ Jobs skipped due to missing dependencies");
      return;
    }

    // DAILY REMINDER
    cron.schedule("0 9 * * *", async () => {
      try {
        const users = await User.findAll();

        for (const user of users) {
          await sendDailyReminder(user);
        }

        console.log("✅ Daily reminders sent");

      } catch (err) {
        console.log("❌ Daily reminder error:", err.message);
      }
    });

    // EXPIRY CHECK
    cron.schedule("0 10 * * *", async () => {
      try {
        const users = await User.findAll({
          where: {
            subscription_plan: {
              [Op.in]: ["monthly", "ten_months", "yearly"]
            }
          }
        });

        for (const user of users) {
          const expiry = user.current_period_end;
          if (!expiry) continue;

          const diffDays =
            (new Date(expiry) - new Date()) /
            (1000 * 60 * 60 * 24);

          if (diffDays <= 3) {
            await sendExpiryWarning(user);
          }
        }

        console.log("⚠️ Expiry checks completed");

      } catch (err) {
        console.log("❌ Expiry job error:", err.message);
      }
    });

  } catch (err) {
    console.error("❌ Cron setup failed:", err.message);
  }
};

startJobs();

module.exports = startJobs;