const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

// ==========================
// SAFE LOGGER (INLINE)
// ==========================
const isDev =
  process.env.NODE_ENV !== "production";

const log = {
  info: (msg) => isDev && console.log("ℹ️", msg),
  success: (msg) => isDev && console.log("✅", msg),
  error: (msg) => console.error("❌", msg)
};

// ==========================
// REGISTER USER
// ==========================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // DEBUG LOG (DEV ONLY)
    log.info("REGISTER API HIT");

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // Check existing user
    const existingUser = await User.findOne({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword
    });

    log.success("User registered successfully");

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      }
    });

  } catch (error) {

    // SAFE ERROR LOGGING
    log.error("REGISTER ERROR");

    if (isDev) {
      console.error(error);
    }

    return res.status(500).json({
      success: false,
      message: "Server error during registration"
    });
  }
});

// ==========================
// LOGIN USER
// ==========================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    log.info("LOGIN API HIT");

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required"
      });
    }

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    log.success("Login successful");

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {

    log.error("LOGIN ERROR");

    if (isDev) {
      console.error(error);
    }

    return res.status(500).json({
      success: false,
      message: "Server error during login"
    });
  }
});

module.exports = router;