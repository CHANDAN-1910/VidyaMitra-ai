import { useEffect, useState } from "react";

import { io } from "socket.io-client";

const socket = io(
  "https://your-backend-url.onrender.com"
);

export default function Classroom() {

  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([]);

  const roomId = "math-class";

  useEffect(() => {

    socket.emit("join-room", roomId);

    socket.on("message", (data) => {

      setMessages((prev) => [
        ...prev,
        data
      ]);

    });

  }, []);

  const sendMessage = () => {

    socket.emit("message", {
      roomId,
      text: message
    });

    setMessage("");
  };

  return (
    <div>

      <h1>🎓 AI Classroom</h1>

      <div>

        {messages.map((msg, i) => (
          <p key={i}>{msg.text}</p>
        ))}

      </div>

      <input
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
      />

      <button onClick={sendMessage}>
        Send
      </button>

    </div>
  );
}