import React, {
  useState,
  useEffect
} from "react";

import Sidebar from "../components/Sidebar";
import MessageBubble from "../components/MessageBubble";
import ChatInput from "../components/ChatInput";

import "../styles/chat.css";

import {
  sendMessage,
  getChatHistory
} from "../services/api";

export default function Chat() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [subject, setSubject] = useState("General");

  const userId = 1;

  // =========================
  // SAFE LOGGER (FRONTEND DEBUG ONLY)
  // =========================
  const safeLog = (type, msg) => {

    // Only show logs in development mode
    if (process.env.NODE_ENV !== "development") return;

    if (type === "error") {
      console.error("❌", msg);
    } else {
      console.log("ℹ️", msg);
    }
  };

  // =========================
  // LOAD CHAT HISTORY
  // =========================
  const loadHistory = async () => {

    try {

      const res = await getChatHistory(userId);

      setHistory(res.data.chats || []);

      const formatted = [];

      res.data.chats.forEach((chat) => {

        formatted.push({
          type: "user",
          text: chat.message
        });

        formatted.push({
          type: "ai",
          text: chat.response
        });

      });

      setMessages(formatted);

    } catch (error) {

      safeLog(
        "error",
        `Chat history load failed: ${error?.message || error}`
      );

      setMessages([
        {
          type: "ai",
          text: "Failed to load chat history"
        }
      ]);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // =========================
  // SUBJECT HANDLER
  // =========================
  const handleSubject = (sub) => {

    setSubject(sub);

    setMessage(
      `You are now helping me with ${sub}.`
    );
  };

  // =========================
  // SEND MESSAGE
  // =========================
  const handleSend = async () => {

    if (!message.trim()) return;

    const finalMessage =
      `[${subject}] ${message}`;

    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: finalMessage
      }
    ]);

    setMessage("");
    setLoading(true);

    try {

      const res = await sendMessage({
        message: finalMessage,
        userId
      });

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: res.data.aiResponse
        }
      ]);

      loadHistory();

    } catch (error) {

      safeLog(
        "error",
        `AI send failed: ${error?.message || error}`
      );

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: "AI server error"
        }
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="chat-layout">

      <Sidebar history={history} />

      <div className="chat-container">

        <div className="chat-header">
          🤖 VidyaMitra AI Assistant
        </div>

        {/* SUBJECT BUTTONS */}
        <div className="subject-buttons">

          <button
            className="subject-btn"
            onClick={() => handleSubject("Math")}
          >
            Math
          </button>

          <button
            className="subject-btn"
            onClick={() => handleSubject("Physics")}
          >
            Physics
          </button>

          <button
            className="subject-btn"
            onClick={() => handleSubject("Chemistry")}
          >
            Chemistry
          </button>

          <button
            className="subject-btn"
            onClick={() => handleSubject("Programming")}
          >
            Coding
          </button>

        </div>

        {/* CHAT MESSAGES */}
        <div className="chat-messages">

          {messages.map((msg, index) => (
            <MessageBubble
              key={index}
              type={msg.type}
              text={msg.text}
            />
          ))}

          {loading && (
            <div className="message ai-message typing">
              VidyaMitra AI is typing...
            </div>
          )}

        </div>

        <ChatInput
          message={message}
          setMessage={setMessage}
          handleSend={handleSend}
        />

      </div>
    </div>
  );
}