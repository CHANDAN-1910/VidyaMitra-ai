import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      {/* TITLE */}
      <h1 className="dashboard-title">
        🤖 VidyaMitra AI Dashboard
      </h1>

      {/* GRID */}
      <div className="card-grid">

        {/* CHAT */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/chat")}
        >
          <div className="card-title">💬 AI Chat</div>
          <div className="card-desc">
            Ask anything to AI tutor
          </div>
        </div>

        {/* NOTES */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/notes")}
        >
          <div className="card-title">📝 Notes Generator</div>
          <div className="card-desc">
            Create smart study notes
          </div>
        </div>

        {/* QUIZ */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/quiz")}
        >
          <div className="card-title">🧠 Quiz Generator</div>
          <div className="card-desc">
            Generate MCQ tests instantly
          </div>
        </div>

        {/* PDF */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/pdf")}
        >
          <div className="card-title">📄 PDF Explainer</div>
          <div className="card-desc">
            Summarize PDF with AI
          </div>
        </div>

        {/* IMAGE SOLVER */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/image-solver")}
        >
          <div className="card-title">🖼 Image Solver</div>
          <div className="card-desc">
            Solve image-based questions
          </div>
        </div>

        {/* RESUME */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/resume")}
        >
          <div className="card-title">📄 Resume Analyzer</div>
          <div className="card-desc">
            AI career improvement tool
          </div>
        </div>

        {/* PROGRESS */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/progress")}
        >
          <div className="card-title">📊 Progress Tracker</div>
          <div className="card-desc">
            Track your learning growth
          </div>
        </div>

        {/* ADMIN */}
        <div
          className="dashboard-card"
          onClick={() => navigate("/admin")}
        >
          <div className="card-title">🛠 Admin Panel</div>
          <div className="card-desc">
            Platform analytics dashboard
          </div>
        </div>

        {/* 💎 UPGRADE PLAN (YOUR REQUEST) */}
        <div
          className="dashboard-card upgrade-card"
          onClick={() => navigate("/pricing")}
        >
          <div className="card-title">
            💎 Upgrade Plan
          </div>

          <div className="card-desc">
            Unlock unlimited AI features
          </div>
        </div>

      </div>
    </div>
  );
}