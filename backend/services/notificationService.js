const Notification = require("../models/notification");
const sendEmail = require("./emailService");

// 📌 DAILY STUDY REMINDER
const sendDailyReminder = async (user) => {

  await Notification.create({
    userId: user._id,
    title: "📚 Study Reminder",
    message: "Don't forget your AI tutor session today!",
    type: "in-app"
  });
};

// 📌 PAYMENT SUCCESS
const sendPaymentSuccess = async (user) => {

  await Notification.create({
    userId: user._id,
    title: "🎉 Payment Successful",
    message: "Welcome to VidyaMitra Pro!",
    type: "in-app"
  });

  await sendEmail(
    user.email,
    "Payment Successful 🎉",
    "Welcome to VidyaMitra Pro!"
  );
};

// 📌 SUBSCRIPTION EXPIRY WARNING
const sendExpiryWarning = async (user) => {

  await Notification.create({
    userId: user._id,
    title: "⚠️ Subscription Ending",
    message: "Renew your plan to continue AI access",
    type: "in-app"
  });
};

module.exports = {
  sendDailyReminder,
  sendPaymentSuccess,
  sendExpiryWarning
};