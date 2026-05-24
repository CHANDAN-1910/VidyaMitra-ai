// =======================
// ENV CONFIG
// =======================
require("dotenv").config();

// =======================
// CORE IMPORTS
// =======================
const express = require("express");
const cors = require("cors");
const path = require("path");

// =======================
// SECURITY IMPORTS
// =======================
const helmet = require("helmet");
const compression = require("compression");
const rateLimit = require("express-rate-limit");

// =======================
// APP INIT
// =======================
const app = express();

// =======================
// LOGGER MIDDLEWARE
// =======================
const logger =
  require("./middleware/logger");

// =======================
// SUPABASE CLIENT
// =======================
const supabase =
  require("./config/db");

// =======================
// ROUTES IMPORT
// =======================

// AUTH ROUTES
const authRoutes =
  require("./routes/authRoutes");

// AI ROUTES
const aiRoutes =
  require("./routes/aiRoutes");

// CHAT ROUTES
const chatRoutes =
  require("./routes/chatRoutes");

// PDF ROUTES
const pdfRoutes =
  require("./routes/pdfRoutes");

// IMAGE ROUTES
const imageRoutes =
  require("./routes/imageRoutes");

// PAYMENT ROUTES
const paymentRoutes =
  require("./routes/paymentRoutes");

// ANALYTICS ROUTES
const analyticsRoutes =
  require("./routes/analyticsRoutes");

// HEALTH ROUTES
const healthRoutes =
  require("./routes/healthRoutes");

// STATE ROUTES
const stateRoutes =
  require("./routes/stateRoutes");

// INVESTOR ROUTES
const investorRoutes =
  require("./routes/investorRoutes");

// ENTERPRISE ROUTES
const enterpriseRoutes =
  require("./routes/enterpriseRoutes");

// GLOBAL ROUTES
const globalRoutes =
  require("./routes/globalRoutes");

// =======================
// DATABASE CONNECTION TEST
// =======================
(async () => {

  try {

    const {

      data,

      error

    } = await supabase

      .from("users")

      .select("*")

      .limit(1);

    if (error) {

      console.log(
        "⚠️ Supabase connection issue:"
      );

      console.log(
        error.message
      );

    } else {

      console.log(
        "✅ Supabase connected successfully"
      );

    }

  } catch (err) {

    console.log(
      "❌ Database connection failed:"
    );

    console.log(
      err.message
    );

  }

})();

// =======================
// SECURITY MIDDLEWARE
// =======================

// HELMET SECURITY
app.use(helmet());

// RESPONSE COMPRESSION
app.use(compression());

// RATE LIMITER
const limiter =
  rateLimit({

    windowMs:
      15 * 60 * 1000,

    max: 200,

    standardHeaders: true,

    legacyHeaders: false,

    message: {

      success: false,

      message:
        "Too many requests. Please try again later."

    }

  });

app.use(limiter);

// =======================
// LOGGER
// =======================
app.use(logger);

// =======================
// CORS CONFIG
// =======================
app.use(

  cors({

    origin:
      process.env.FRONTEND_URL || "*",

    credentials: true,

    methods: [

      "GET",

      "POST",

      "PUT",

      "DELETE",

      "OPTIONS"

    ],

    allowedHeaders: [

      "Content-Type",

      "Authorization"

    ]

  })

);

// =======================
// BODY PARSERS
// =======================
app.use(

  express.json({

    limit: "10mb"

  })

);

app.use(

  express.urlencoded({

    extended: true,

    limit: "10mb"

  })

);

// =======================
// STATIC FILES
// =======================
app.use(

  "/uploads",

  express.static(

    path.join(
      __dirname,
      "uploads"
    )

  )

);

// =======================
// SAFE ROUTE LOADER
// =======================
const safeUse =
  (routePath, routeHandler) => {

    if (

      !routeHandler ||

      typeof routeHandler !== "function"

    ) {

      console.log(
        `⚠️ Route skipped: ${routePath}`
      );

      return;

    }

    app.use(

      routePath,

      routeHandler

    );

  };

// =======================
// API ROUTES
// =======================

// AUTH
safeUse(
  "/api/auth",
  authRoutes
);

// AI
safeUse(
  "/api/ai",
  aiRoutes
);

// CHAT
safeUse(
  "/api/chat",
  chatRoutes
);

// PDF
safeUse(
  "/api/pdf",
  pdfRoutes
);

// IMAGE
safeUse(
  "/api/image",
  imageRoutes
);

// PAYMENT
safeUse(
  "/api/payment",
  paymentRoutes
);

// ANALYTICS
safeUse(
  "/api/analytics",
  analyticsRoutes
);

// STATES
safeUse(
  "/api/states",
  stateRoutes
);

// INVESTOR
safeUse(
  "/api/investor",
  investorRoutes
);

// ENTERPRISE
safeUse(
  "/api/enterprise",
  enterpriseRoutes
);

// GLOBAL
safeUse(
  "/api/global",
  globalRoutes
);

// HEALTH
safeUse(
  "/api",
  healthRoutes
);

// =======================
// ROOT ROUTE
// =======================
app.get("/", (req, res) => {

  res.status(200).json({

    success: true,

    message:
      "🚀 VidyaMitra AI Backend Running (Supabase Mode)",

    version: "1.0.0"

  });

});

// =======================
// HEALTH CHECK
// =======================
app.get("/health", (req, res) => {

  res.status(200).json({

    success: true,

    status: "OK",

    uptime:
      process.uptime(),

    timestamp:
      new Date().toISOString(),

    environment:
      process.env.NODE_ENV || "development"

  });

});

// =======================
// 404 HANDLER
// =======================
app.use((req, res) => {

  res.status(404).json({

    success: false,

    message:
      "Route not found"

  });

});

// =======================
// GLOBAL ERROR HANDLER
// =======================
app.use(

  (

    err,

    req,

    res,

    next

  ) => {

    console.error(
      "❌ Server Error:"
    );

    console.error(
      err.stack
    );

    res.status(500).json({

      success: false,

      message:
        "Internal Server Error"

    });

  }

);

// =======================
// SERVER START
// =======================
const PORT =
  process.env.PORT || 5000;

app.listen(

  PORT,

  "0.0.0.0",

  () => {

    console.log(
      `🚀 Server running on port ${PORT}`
    );

    console.log(
      `🌍 Environment: ${process.env.NODE_ENV || "development"}`
    );

  }

);