import React, {
  useState
} from "react";

import "../styles/chat.css";

import {
  solveImageDoubt
} from "../services/api";

export default function
ImageSolver() {

  const [file, setFile] =
    useState(null);

  const [result, setResult] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleSolve =
    async () => {

    if (!file) return;

    const formData =
      new FormData();

    formData.append(
      "image",
      file
    );

    setLoading(true);

    try {

      const res =
        await solveImageDoubt(
          formData
        );

      setResult(
        res.data.aiResponse
      );

    } catch (error) {

      setResult(
        "Image solving failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        🖼 AI Image Doubt Solver
      </h1>

      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setFile(
            e.target.files[0]
          )
        }
      />

      <br /><br />

      <button
        className="send-btn"
        onClick={handleSolve}
      >
        Solve Doubt
      </button>

      <br /><br />

      {loading && (
        <div className="typing">
          AI is solving...
        </div>
      )}

      <div className="result-box">
        {result}
      </div>

    </div>
  );
}