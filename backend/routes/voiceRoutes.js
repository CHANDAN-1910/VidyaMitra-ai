const express = require("express");
const router = express.Router();

const {
  createVoice
} = require("../controllers/voiceController");

router.post("/generate", createVoice);

module.exports = router;