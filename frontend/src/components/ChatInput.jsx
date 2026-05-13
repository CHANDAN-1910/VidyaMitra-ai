import React from "react";
import { FaMicrophone } from "react-icons/fa";

export default function ChatInput({
  message,
  setMessage,
  handleSend
}) {

  // =========================
  // VOICE INPUT
  // =========================
  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript;

      setMessage(transcript);
    };
  };

  return (
    <div className="chat-input-container">
      <input
        className="chat-input"
        placeholder="Ask your doubt..."
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
      />

      <button
        className="voice-btn"
        onClick={startVoiceInput}
      >
        <FaMicrophone />
      </button>

      <button
        className="send-btn"
        onClick={handleSend}
      >
        Send
      </button>
    </div>
  );
}