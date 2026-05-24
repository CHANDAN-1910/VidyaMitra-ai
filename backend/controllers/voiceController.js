const generateVoice =
  require("../services/voice/voiceService");

exports.createVoice = async (req, res) => {

  try {

    const { text } = req.body;

    const audioPath =
      await generateVoice(text);

    res.json({
      success: true,
      audioUrl: audioPath
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};