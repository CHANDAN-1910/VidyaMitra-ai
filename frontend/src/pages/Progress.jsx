import React from "react";

import "../styles/chat.css";

export default function Progress() {

  const stats = [
    {
      label: "Chats Completed",
      value: 128
    },

    {
      label: "Quizzes Generated",
      value: 34
    },

    {
      label: "Study Hours",
      value: 76
    },

    {
      label: "Homework Checked",
      value: 19
    }
  ];

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        📊 Student Progress Tracker
      </h1>

      {/* STATS */}
      <div className="stats-grid">

        {stats.map((item, index) => (

          <div
            key={index}
            className="stat-card"
          >
            <div className="stat-number">
              {item.value}
            </div>

            <div className="stat-label">
              {item.label}
            </div>
          </div>

        ))}

      </div>

      {/* SUBJECT PROGRESS */}
      <div className="progress-box">

        <h2>📘 Mathematics</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "82%" }}
          ></div>
        </div>

        <p>82% Course Understanding</p>

      </div>

      <div className="progress-box">

        <h2>⚛ Physics</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "65%" }}
          ></div>
        </div>

        <p>65% Course Understanding</p>

      </div>

      <div className="progress-box">

        <h2>💻 Programming</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "91%" }}
          ></div>
        </div>

        <p>91% Course Understanding</p>

      </div>

    </div>
  );
}