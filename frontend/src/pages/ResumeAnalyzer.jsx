import React, { useState } from "react";

import "../styles/chat.css";

import { sendMessage }
  from "../services/api";

export default function ResumeAnalyzer() {

  const [resume, setResume] =
    useState("");

  const [analysis, setAnalysis] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const analyzeResume =
    async () => {

    if (!resume) return;

    setLoading(true);

    try {

      const res =
        await sendMessage({
          message:
`You are a professional HR recruiter.

Analyze this resume and give:
1. Resume score out of 100
2. Strengths
3. Weaknesses
4. Missing skills
5. Career improvement tips
6. ATS optimization tips

Resume:
${resume}`,
          userId: 1
        });

      setAnalysis(
        res.data.aiResponse
      );

    } catch (error) {

      setAnalysis(
        "Resume analysis failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        📄 AI Resume Analyzer
      </h1>

      <textarea
        className="text-area"
        placeholder="Paste your resume here..."
        value={resume}
        onChange={(e) =>
          setResume(e.target.value)
        }
      />

      <br /><br />

      <button
        className="send-btn"
        onClick={analyzeResume}
      >
        Analyze Resume
      </button>

      {loading && (
        <div className="typing">
          AI is analyzing resume...
        </div>
      )}

      <div className="result-box">
        {analysis}
      </div>

    </div>
  );
}