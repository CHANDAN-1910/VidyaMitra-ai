import { useState } from "react";

export default function AIAssistant() {

  const [question, setQuestion] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const askAI = async () => {

    const res = await fetch(
      "https://your-backend.com/api/ai/tutor",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: question
        })
      }
    );

    const data = await res.json();

    setAnswer(data.reply);
  };

  return (
    <div>

      <h2>🤖 AI Assistant</h2>

      <input
        onChange={(e) =>
          setQuestion(e.target.value)
        }
      />

      <button onClick={askAI}>
        Ask AI
      </button>

      <p>{answer}</p>

    </div>
  );
}