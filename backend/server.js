const express = require("express");
const cors = require("cors");
require("dotenv").config();

// =======================
// APP INIT
// =======================
const app = express();

// =======================
// DATABASE CONNECTION
// =======================
const { connectDB } = require("./config/db");

// =======================
// ROUTES IMPORT
// =======================
const authRoutes = require("./routes/authRoutes");
const aiRoutes = require("./routes/aiRoutes");
const chatRoutes = require("./routes/chatRoutes");
const pdfRoutes = require("./routes/pdfRoutes");
const imageRoutes = require("./routes/imageRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

// =======================
// MIDDLEWARE
// =======================
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =======================
// STATIC FILES
// =======================
app.use("/uploads", express.static("uploads"));

// =======================
// DATABASE CONNECT (SAFE)
// =======================
connectDB()
  .then(() => {
    // DB connected successfully
  })
  .catch((err) => {
    // only critical error shown
    process.stderr.write(
      "❌ Database connection failed\n"
    );
  });

// =======================
// ROUTE SAFETY CHECK
// =======================
const safeUse = (path, route) => {
  if (!route || typeof route !== "function") return;
  app.use(path, route);
};

// =======================
// API ROUTES
// =======================
safeUse("/api/auth", authRoutes);
safeUse("/api/ai", aiRoutes);
safeUse("/api/chat", chatRoutes);
safeUse("/api/pdf", pdfRoutes);
safeUse("/api/image", imageRoutes);
safeUse("/api/payment", paymentRoutes);
safeUse("/api/analytics", analyticsRoutes);

// =======================
// TEST ROUTE
// =======================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 VidyaMitra AI Backend Running"
  });
});

// =======================
// HEALTH CHECK ROUTE
// =======================
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK"
  });
});

// =======================
// 404 HANDLER
// =======================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// =======================
// SERVER START
// =======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  // Production-safe minimal output
  process.stdout.write(
    `🚀 Server running on port ${PORT}\n`
  );
});