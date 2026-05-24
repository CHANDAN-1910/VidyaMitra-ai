import { useEffect, useState } from "react";
import socket from "../services/socket";

export default function RealtimeChat() {

  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([]);

  useEffect(() => {

    socket.on("message", (data) => {

      setMessages((prev) => [
        ...prev,
        data
      ]);

    });

  }, []);

  const sendMessage = () => {

    socket.emit("message", message);

    setMessage("");
  };

  return (
    <div>

      {messages.map((msg, index) => (
        <p key={index}>{msg}</p>
      ))}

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