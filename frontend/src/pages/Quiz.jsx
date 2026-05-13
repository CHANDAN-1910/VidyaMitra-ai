import React, { useState } from "react";

import "../styles/chat.css";

import { sendMessage } from "../services/api";

export default function Quiz() {

  const [topic, setTopic] = useState("");
  const [quiz, setQuiz] = useState("");

  const generateQuiz = async () => {

    if (!topic) return;

    try {

      const res = await sendMessage({
        message:
          `Generate 5 quiz questions with answers about ${topic}`,
        userId: 1
      });

      setQuiz(res.data.aiResponse);

    } catch (error) {
      setQuiz("Quiz generation failed");
    }
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        ❓ AI Quiz Generator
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
        onClick={generateQuiz}
      >
        Generate Quiz
      </button>

      <br /><br />

      <div className="message ai-message">
        {quiz}
      </div>

    </div>
  );
}