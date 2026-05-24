import React, { useState } from "react";
import axios from "axios";

export default function ChapterLearning() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState("");
  const [activeTab, setActiveTab] = useState("");

  const className = "7";
  const subject = "Maths";
  const chapter = "Fractions and Decimals";

  // =========================
  // API CALL HANDLER
  // =========================
  const handleAction = async (type) => {
    setLoading(true);
    setActiveTab(type);

    try {
      let endpoint = "";

      if (type === "learn") {
        endpoint = "/api/chapter/learn";
      } else if (type === "quiz") {
        endpoint = "/api/chapter/quiz";
      } else if (type === "flashcards") {
        endpoint = "/api/chapter/flashcards";
      } else if (type === "summary") {
        endpoint = "/api/chapter/summary";
      }

      const res = await axios.post(endpoint, {
        className,
        subject,
        chapter,
      });

      setData(res.data);
    } catch (error) {
      console.error("Error:", error);
      setData("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <h1 style={styles.title}>📘 Chapter Learning</h1>

      <h2 style={styles.chapter}>
        Class {className} - {subject} - {chapter}
      </h2>

      <hr />

      {/* BUTTONS */}
      <div style={styles.buttonContainer}>
        <button
          style={styles.button}
          onClick={() => handleAction("learn")}
        >
          🤖 Learn with AI
        </button>

        <button
          style={styles.button}
          onClick={() => handleAction("quiz")}
        >
          📝 Quiz
        </button>

        <button
          style={styles.button}
          onClick={() => handleAction("flashcards")}
        >
          🧠 Flashcards
        </button>

        <button
          style={styles.button}
          onClick={() => handleAction("summary")}
        >
          📄 Summary
        </button>
      </div>

      {/* LOADING */}
      {loading && (
        <p style={styles.loading}>
          ⏳ Loading AI content...
        </p>
      )}

      {/* OUTPUT */}
      <div style={styles.outputBox}>
        {data && typeof data === "object"
          ? JSON.stringify(data, null, 2)
          : data}
      </div>
    </div>
  );
}

// =========================
// INLINE STYLES (CLEAN UI)
// =========================
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    maxWidth: "800px",
    margin: "auto",
  },

  title: {
    textAlign: "center",
    fontSize: "28px",
    marginBottom: "10px",
  },

  chapter: {
    textAlign: "center",
    fontSize: "18px",
    color: "#444",
  },

  buttonContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginTop: "20px",
  },

  button: {
    padding: "12px",
    fontSize: "16px",
    cursor: "pointer",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#4f46e5",
    color: "white",
    fontWeight: "bold",
  },

  loading: {
    textAlign: "center",
    marginTop: "15px",
    color: "orange",
  },

  outputBox: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f5f5f5",
    borderRadius: "10px",
    minHeight: "200px",
    whiteSpace: "pre-wrap",
  },
};