import React, { useState } from "react";

import "../styles/chat.css";

import { sendMessage }
  from "../services/api";

export default function Timetable() {

  const [goal, setGoal] =
    useState("");

  const [hours, setHours] =
    useState("");

  const [result, setResult] =
    useState("");

  const generatePlan =
    async () => {

    if (!goal || !hours) return;

    try {

      const res =
        await sendMessage({
          message:
`Create a student study timetable for:
Goal: ${goal}
Study Hours Per Day: ${hours}

Create a clean daily study schedule.`,
          userId: 1
        });

      setResult(
        res.data.aiResponse
      );

    } catch (error) {

      setResult(
        "Failed to generate timetable"
      );
    }
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        📅 AI Timetable Generator
      </h1>

      <input
        className="chat-input"
        placeholder="Your Goal..."
        value={goal}
        onChange={(e) =>
          setGoal(e.target.value)
        }
      />

      <br /><br />

      <input
        className="chat-input"
        placeholder="Study hours per day..."
        value={hours}
        onChange={(e) =>
          setHours(e.target.value)
        }
      />

      <br /><br />

      <button
        className="send-btn"
        onClick={generatePlan}
      >
        Generate Timetable
      </button>

      <br /><br />

      <div className="timetable-box">
        {result}
      </div>

    </div>
  );
}