import React, {
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import "../styles/chat.css";

export default function Register() {

  const navigate =
    useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const handleRegister =
    () => {

    navigate("/login");
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        📝 Register
      </h1>

      <input
        className="chat-input"
        placeholder="Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br /><br />

      <input
        className="chat-input"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <br /><br />

      <input
        type="password"
        className="chat-input"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br /><br />

      <button
        className="send-btn"
        onClick={handleRegister}
      >
        Register
      </button>

    </div>
  );
}