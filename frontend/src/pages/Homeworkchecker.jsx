import React, { useState } from "react";

import "../styles/chat.css";

import { sendMessage }
  from "../services/api";

export default function HomeworkChecker() {

  const [answer, setAnswer] =
    useState("");

  const [feedback, setFeedback] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const checkHomework =
    async () => {

    if (!answer) return;

    setLoading(true);

    try {

      const res =
        await sendMessage({
          message:
`You are an expert teacher.

Check this student's homework answer carefully.

Give:
1. Score out of 10
2. Mistakes
3. Improvements
4. Better explanation

Student Answer:
${answer}`,
          userId: 1
        });

      setFeedback(
        res.data.aiResponse
      );

    } catch (error) {

      setFeedback(
        "Homework checking failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        📘 AI Homework Checker
      </h1>

      <textarea
        className="text-area"
        placeholder="Paste your homework answer here..."
        value={answer}
        onChange={(e) =>
          setAnswer(e.target.value)
        }
      />

      <br /><br />

      <button
        className="send-btn"
        onClick={checkHomework}
      >
        Check Homework
      </button>

      {loading && (
        <div className="typing">
          AI is checking homework...
        </div>
      )}

      <div className="result-box">
        {feedback}
      </div>

    </div>
  );
}