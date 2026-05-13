import React from "react";

import API from "../services/api";

import "../styles/chat.css";

export default function Pricing() {

  const handleUpgrade = async () => {

    const res =
      await API.post(
        "/payment/create-checkout"
      );

    window.location.href =
      res.data.url;
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        💎 Upgrade to Premium
      </h1>

      <div className="dashboard-card">

        <h2>Free Plan</h2>

        <p>✔ 20 AI requests/day</p>
        <p>✔ Basic features</p>

      </div>

      <br />

      <div className="dashboard-card">

        <h2>Premium Plan</h2>

        <p>🔥 Unlimited AI</p>
        <p>🔥 PDF + Image + Resume AI</p>
        <p>🔥 Priority responses</p>

        <button
          className="send-btn"
          onClick={handleUpgrade}
        >
          Upgrade ₹199/month
        </button>

      </div>

    </div>
  );
}