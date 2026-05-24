import React from "react";
import API from "../services/api";
import "../styles/chat.css";

export default function Pricing() {

  // 💳 HANDLE PAYMENT
  const handlePayment = async (plan, price) => {

    try {

      const res = await API.post(
        "/payment/create-checkout",
        {
          plan,
          price
        }
      );

      if (res.data?.url) {
        window.location.href = res.data.url;
      } else {
        alert("Payment session failed. Try again.");
      }

    } catch (error) {
      console.error("Payment Error:", error);
      alert("Something went wrong while creating payment.");
    }
  };

  return (
    <div className="dashboard">

      {/* HEADER */}
      <h1 className="dashboard-title">
        💎 Upgrade to Premium
      </h1>

      {/* FREE PLAN */}
      <div className="dashboard-card">

        <h2>🆓 Free Plan</h2>

        <p>✔ 20 AI requests/day</p>
        <p>✔ Basic AI Tutor</p>
        <p>✔ Limited features</p>

      </div>

      <br />

      {/* PREMIUM PLAN */}
      <div className="dashboard-card">

        <h2>🔥 Premium Plan</h2>

        <p>✔ Unlimited AI requests</p>
        <p>✔ PDF + Image + Resume AI</p>
        <p>✔ Priority responses</p>
        <p>✔ Exam Generator Access</p>
        <p>✔ Voice AI (coming soon)</p>

        <button
          className="send-btn"
          onClick={() =>
            handlePayment("Monthly", 1649)
          }
        >
          Upgrade ₹1649 / month
        </button>

      </div>

      <br />

      {/* YEARLY PLAN (OPTIONAL BUT RECOMMENDED) */}
      <div className="dashboard-card">

        <h2>🏆 Yearly Plan</h2>

        <p>✔ All Premium Features</p>
        <p>✔ Save more money</p>
        <p>✔ Priority support</p>

        <button
          className="send-btn"
          onClick={() =>
            handlePayment("Yearly", 19799)
          }
        >
          Upgrade ₹19799 / year
        </button>

      </div>

    </div>
  );
}