import React from "react";

import "../styles/chat.css";

export default function Admin() {

  const users = [
    {
      name: "Chandan",
      chats: 142
    },

    {
      name: "Rahul",
      chats: 88
    },

    {
      name: "Priya",
      chats: 64
    }
  ];

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        🛠 Admin Dashboard
      </h1>

      {/* PLATFORM STATS */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-number">
            1,240
          </div>

          <div className="stat-label">
            Total Users
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-number">
            9,845
          </div>

          <div className="stat-label">
            AI Conversations
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-number">
            4,120
          </div>

          <div className="stat-label">
            PDFs Analyzed
          </div>
        </div>

      </div>

      {/* USER TABLE */}
      <div className="progress-box">

        <h2>👥 Active Users</h2>

        <br />

        {users.map((user, index) => (

          <div
            key={index}
            style={{
              marginBottom: "16px"
            }}
          >
            <strong>{user.name}</strong>

            <p>
              Total AI Chats:
              {user.chats}
            </p>

            <hr />
          </div>

        ))}

      </div>

    </div>
  );
}