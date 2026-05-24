const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// =======================
// MODELS
// =======================
const User = require("../models/User");

// =======================
// UTILITIES
// =======================
const generateCode =
  require("../utils/generateCode");

// =======================
// SERVICES
// =======================
const sendEmail =
  require("../services/emailService");

const applyReferral =
  require("../services/referral.service");

// =======================
// REGISTER USER
// =======================
exports.registerUser = async (req, res) => {
  try {

    const {
      name,
      email,
      password,
      role,
      referredBy // optional referral code
    } = req.body;

    // =======================
    // VALIDATION
    // =======================
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // =======================
    // CHECK EXISTING USER
    // =======================
    const existingUser =
      await User.findOne({
        where: { email }
      });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    // =======================
    // HASH PASSWORD
    // =======================
    const hashedPassword =
      await bcrypt.hash(password, 10);

    // =======================
    // CREATE USER
    // =======================
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "student",

      referralCode: generateCode(),
      referredBy: null,
      referralCount: 0,
      credits: 0
    });

    // =======================
    // APPLY REFERRAL SYSTEM (CLEAN SERVICE)
    // =======================
    if (referredBy) {
      await applyReferral(user, referredBy);
      await user.save(); // save updated referredBy from service
    }

    // =======================
    // SEND WELCOME EMAIL
    // =======================
    try {

      await sendEmail(
        email,
        "Welcome to VidyaMitra AI 🚀",
        `Hi ${name},

Welcome to VidyaMitra AI 🎓

Your Referral Code: ${user.referralCode}

You can now:
✔ Ask AI doubts
✔ Generate notes
✔ Solve homework
✔ Analyze resumes

Happy Learning!
Team VidyaMitra AI`
      );

    } catch (emailError) {
      console.log("Email error:", emailError);
    }

    // =======================
    // SUCCESS RESPONSE
    // =======================
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        referralCode: user.referralCode
      }
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error during registration"
    });
  }
};

// =======================
// LOGIN USER
// =======================
exports.loginUser = async (req, res) => {
  try {

    const { email, password } = req.body;

    // =======================
    // VALIDATION
    // =======================
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required"
      });
    }

    // =======================
    // FIND USER
    // =======================
    const user =
      await User.findOne({
        where: { email }
      });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // =======================
    // CHECK PASSWORD
    // =======================
    const isMatch =
      await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // =======================
    // GENERATE TOKEN
    // =======================
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    // =======================
    // RESPONSE
    // =======================
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        referralCode: user.referralCode
      }
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error during login"
    });
  }
};