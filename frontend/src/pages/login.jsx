import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/chat.css";

// API IMPORT
import { loginUser } from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // =========================
  // REAL LOGIN FUNCTION (JWT)
  // =========================
  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await loginUser({
        email,
        password
      });

      // Save JWT token
      localStorage.setItem("token", res.data.token);

      // Optional: save user info
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login successful 🚀");

      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Login failed ❌");
    }

    setLoading(false);
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        🔐 Login to VidyaMitra AI
      </h1>

      <input
        className="chat-input"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        className="chat-input"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button
        className="send-btn"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

    </div>
  );
}