import { useState } from "react";

import {
  joinWaitlist,
  submitFeedback
} from "../services/growthService";

export default function LaunchPage() {

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const join = async () => {

    await joinWaitlist({
      name,
      email,
      role: "student"
    });

    alert("Joined Waitlist");

  };

  const feedback = async () => {

    await submitFeedback({
      userId: "123",
      rating: 5,
      comment:
        "Amazing AP learning platform"
    });

    alert("Feedback submitted");

  };

  return (
    <div>

      <h1>
        🇮🇳 VidyaMitra AI
      </h1>

      <h2>
        Andhra Pradesh AI Learning Platform
      </h2>

      <input
        placeholder="Name"
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        placeholder="Email"
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <button onClick={join}>
        Join Early Access
      </button>

      <button onClick={feedback}>
        Send Feedback
      </button>

    </div>
  );
}