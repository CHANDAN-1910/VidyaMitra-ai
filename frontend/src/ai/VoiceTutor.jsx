import { useState } from "react";
import axios from "axios";

export default function VoiceTutor() {

  // =========================
  // STATES
  // =========================
  const [text, setText] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] =
    useState(false);

  // =========================
  // SPEAK FUNCTION
  // =========================
  const speak = (message) => {

    // Stop previous speech
    window.speechSynthesis.cancel();

    const speech =
      new SpeechSynthesisUtterance(message);

    speech.lang = "en-US";

    speech.rate = 1;

    speech.pitch = 1;

    speech.volume = 1;

    window.speechSynthesis.speak(speech);
  };

  // =========================
  // START VOICE LISTENING
  // =========================
  const startListening = () => {

    // Browser support check
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      alert(
        "Speech Recognition is not supported in this browser."
      );

      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = false;

    recognition.interimResults = false;

    // Start listening
    setIsListening(true);

    recognition.start();

    // Voice detected
    recognition.onresult = async (event) => {

      const transcript =
        event.results[0][0].transcript;

      setText(transcript);

      setIsListening(false);

      // Send to AI
      await askAI(transcript);
    };

    // Error handling
    recognition.onerror = (event) => {

      console.error(
        "Speech Recognition Error:",
        event.error
      );

      setIsListening(false);

      alert(
        "Voice recognition failed. Try again."
      );
    };

    // Stop listening
    recognition.onend = () => {

      setIsListening(false);
    };
  };

  // =========================
  // SEND QUESTION TO AI
  // =========================
  const askAI = async (question) => {

    try {

      setLoading(true);

      // =========================
      // API CALL
      // =========================
      const response = await axios.post(
        "http://localhost:5000/api/ai/tutor",
        {
          message: question
        }
      );

      const answer =
        response.data.reply;

      // Save AI response
      setAiResponse(answer);

      // Speak AI response
      speak(answer);

    } catch (error) {

      console.error(error);

      setAiResponse(
        "Failed to get AI response."
      );

    } finally {

      setLoading(false);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div
      className="
        min-h-screen
        bg-gray-100
        flex
        items-center
        justify-center
        p-6
      "
    >

      <div
        className="
          bg-white
          shadow-lg
          rounded-2xl
          p-8
          max-w-2xl
          w-full
        "
      >

        {/* TITLE */}
        <h1
          className="
            text-3xl
            font-bold
            mb-6
            text-center
          "
        >
          🎤 Voice AI Tutor
        </h1>

        {/* BUTTON */}
        <div className="flex justify-center">

          <button
            onClick={startListening}
            disabled={loading}
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-6
              py-3
              rounded-xl
              text-lg
              font-semibold
              transition
            "
          >

            {isListening
              ? "🎙 Listening..."
              : "🎤 Speak"}

          </button>

        </div>

        {/* USER TEXT */}
        <div className="mt-8">

          <h2
            className="
              text-xl
              font-semibold
              mb-2
            "
          >
            🧑 Your Question:
          </h2>

          <div
            className="
              bg-gray-100
              p-4
              rounded-lg
            "
          >
            {text || "No speech detected yet."}
          </div>

        </div>

        {/* AI RESPONSE */}
        <div className="mt-6">

          <h2
            className="
              text-xl
              font-semibold
              mb-2
            "
          >
            🤖 AI Response:
          </h2>

          <div
            className="
              bg-blue-50
              p-4
              rounded-lg
            "
          >

            {loading
              ? "AI is thinking..."
              : aiResponse ||
                "AI response will appear here."}

          </div>

        </div>

      </div>

    </div>
  );
}