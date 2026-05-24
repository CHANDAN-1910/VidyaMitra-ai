import { useState } from "react";

import axios from "axios";

const API =
  "https://your-backend-url.com/api";

export default function NationalDashboard() {

  const [analytics, setAnalytics] =
    useState(null);

  const [translated, setTranslated] =
    useState("");

  const loadAnalytics =
    async () => {

      const res =
        await axios.get(
          `${API}/national/analytics`
        );

      setAnalytics(
        res.data.analytics
      );

    };

  const translate =
    async () => {

      const res =
        await axios.post(
          `${API}/national/translate`,
          {
            text: "Welcome to VidyaMitra AI",
            language: "te"
          }
        );

      setTranslated(
        res.data.translated
      );

    };

  return (
    <div>

      <h1>
        🇮🇳 National Dashboard
      </h1>

      <button onClick={loadAnalytics}>
        Load Analytics
      </button>

      <button onClick={translate}>
        Telugu Translation
      </button>

      {analytics && (
        <div>

          <h3>
            Students:
            {analytics.totalStudents}
          </h3>

          <h3>
            Teachers:
            {analytics.totalTeachers}
          </h3>

          <h3>
            Schools:
            {analytics.totalSchools}
          </h3>

          <h3>
            States:
            {analytics.activeStates}
          </h3>

        </div>
      )}

      <h2>{translated}</h2>

    </div>
  );
}