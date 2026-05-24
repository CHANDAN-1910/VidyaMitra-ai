// 📁 frontend/src/pages/Progress.jsx

import React from "react";

import "../styles/chat.css";

export default function Progress() {

  // ======================================================
  // STUDENT STATS
  // ======================================================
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

  // ======================================================
  // SUBJECT PROGRESS DATA
  // ======================================================
  const subjects = [

    {
      name: "Mathematics",
      emoji: "📘",
      progress: 82
    },

    {
      name: "Physics",
      emoji: "⚛",
      progress: 65
    },

    {
      name: "Programming",
      emoji: "💻",
      progress: 91
    },

    {
      name: "Science",
      emoji: "🧪",
      progress: 74
    },

    {
      name: "English",
      emoji: "📖",
      progress: 88
    }

  ];

  return (

    <div className="dashboard">

      {/* ======================================================
          PAGE TITLE
      ====================================================== */}
      <h1 className="dashboard-title">

        📊 Student Progress Tracker

      </h1>

      {/* ======================================================
          STATS SECTION
      ====================================================== */}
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

      {/* ======================================================
          SUBJECT PROGRESS SECTION
      ====================================================== */}
      <div className="subjects-progress">

        {subjects.map((subject, index) => (

          <div
            key={index}
            className="progress-box"
          >

            <h2>

              {subject.emoji} {subject.name}

            </h2>

            {/* PROGRESS BAR */}
            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width: `${subject.progress}%`
                }}
              ></div>

            </div>

            <p>

              {subject.progress}%
              Course Understanding

            </p>

          </div>

        ))}

      </div>

    </div>

  );

}