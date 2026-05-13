import React, { useState } from "react";

import "../styles/chat.css";

import { uploadPDF }
  from "../services/api";

export default function PDFExplain() {

  const [file, setFile] =
    useState(null);

  const [result, setResult] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleUpload = async () => {

    if (!file) return;

    const formData = new FormData();

    formData.append("pdf", file);

    setLoading(true);

    try {

      const res =
        await uploadPDF(formData);

      setResult(res.data.aiExplanation);

    } catch (error) {

      setResult(
        "PDF analysis failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        📄 AI PDF Explainer
      </h1>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <br /><br />

      <button
        className="send-btn"
        onClick={handleUpload}
      >
        Upload PDF
      </button>

      <br /><br />

      {loading && (
        <div className="typing">
          AI is analyzing PDF...
        </div>
      )}

      <div className="message ai-message">
        {result}
      </div>

    </div>
  );
}