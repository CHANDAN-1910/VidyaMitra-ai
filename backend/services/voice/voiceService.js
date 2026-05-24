const textToSpeech = require("@google-cloud/text-to-speech");
const fs = require("fs");

const client = new textToSpeech.TextToSpeechClient();

async function generateVoice(text) {

  const request = {
    input: { text },
    voice: {
      languageCode: "en-IN",
      ssmlGender: "FEMALE",
    },
    audioConfig: {
      audioEncoding: "MP3",
    },
  };

  const [response] =
    await client.synthesizeSpeech(request);

  const filePath =
    `backend/services/voice/output.mp3`;

  fs.writeFileSync(
    filePath,
    response.audioContent,
    "binary"
  );

  return filePath;
}

module.exports = generateVoice;