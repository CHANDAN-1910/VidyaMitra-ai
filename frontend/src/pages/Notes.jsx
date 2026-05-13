import React, { useState } from "react";

import "../styles/chat.css";

import { sendMessage } from "../services/api";

export default function Notes() {

  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");

  const generateNotes = async () => {

    if (!topic) return;

    try {

      const res = await sendMessage({
        message:
          `Generate detailed study notes about ${topic}`,
        userId: 1
      });

      setNotes(res.data.aiResponse);

    } catch (error) {
      setNotes("Failed to generate notes");
    }
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        📝 AI Notes Generator
      </h1>

      <input
        className="chat-input"
        placeholder="Enter topic..."
        value={topic}
        onChange={(e) =>
          setTopic(e.target.value)
        }
      />

      <br /><br />

      <button
        className="send-btn"
        onClick={generateNotes}
      >
        Generate Notes
      </button>

      <br /><br />

      <div className="message ai-message">
        {notes}
      </div>

    </div>
  );
}