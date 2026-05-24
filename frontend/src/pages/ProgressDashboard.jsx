import { useEffect, useState } from "react";

import axios from "axios";

export default function ProgressDashboard() {

  const [data, setData] = useState(null);

  useEffect(() => {

    axios.get("/api/progress/user123")
      .then(res => setData(res.data));

  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>

      <h2>📊 Student Progress</h2>

      <p>📚 Chapters: {data.chaptersCompleted}</p>

      <p>🧠 Avg Score: {data.averageScore}%</p>

      <p>⚠ Weak Subjects:</p>

      <ul>
        {data.weakSubjects.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

    </div>
  );
}