import React from "react";

export default function MessageBubble({ type, text }) {
  return (
    <div
      className={`message ${
        type === "user"
          ? "user-message"
          : "ai-message"
      }`}
    >
      {text}
    </div>
  );
}