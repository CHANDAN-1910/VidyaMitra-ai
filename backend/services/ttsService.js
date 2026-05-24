const fs = require("fs");
const textToSpeech = require("@google-cloud/text-to-speech");

const client = new textToSpeech.TextToSpeechClient();

async function generateVoice(text, fileName = "voice.mp3") {

  const request = {
    input: { text },
    voice: {
      languageCode: "en-IN",
      ssmlGender: "NEUTRAL",
    },
    audioConfig: {
      audioEncoding: "MP3",
    },
  };

  const [response] =
    await client.synthesizeSpeech(request);

  fs.writeFileSync(
    fileName,
    response.audioContent,
    "binary"
  );

  return fileName;
}

module.exports = generateVoice;