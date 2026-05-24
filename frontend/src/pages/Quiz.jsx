import React, { useState } from "react";

import "../styles/chat.css";

import { sendMessage } from "../services/api";

export default function Quiz() {

  const [topic, setTopic] = useState("");

  const [quiz, setQuiz] = useState("");

  const [loading, setLoading] = useState(false);

  const generateQuiz = async () => {

    if (!topic.trim()) {

      setQuiz("Please enter a topic");

      return;
    }

    try {

      setLoading(true);

      setQuiz("");

      const res = await sendMessage({

        message:
          `Generate 5 quiz questions with answers about ${topic}. Format clearly with questions and answers.`,

        userId: 1

      });

      setQuiz(res.data.aiResponse);

    } catch (error) {

      console.error(error);

      setQuiz("Quiz generation failed");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="dashboard">

      <h1 className="dashboard-title">
        ❓ AI Quiz Generator
      </h1>

      <p className="dashboard-subtitle">
        Generate AI-powered quizzes instantly
      </p>

      <div className="chat-input-container">

        <input

          type="text"

          className="chat-input"

          placeholder="Enter topic (Example: Algebra)"

          value={topic}

          onChange={(e) =>
            setTopic(e.target.value)
          }

        />

        <button

          className="send-btn"

          onClick={generateQuiz}

          disabled={loading}

        >

          {loading
            ? "Generating..."
            : "Generate Quiz"}

        </button>

      </div>

      <div className="chat-box">

        {quiz && (

          <div className="message ai-message">

            <pre
              style={{
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            >
              {quiz}
            </pre>

          </div>

        )}

      </div>

    </div>

  );

}