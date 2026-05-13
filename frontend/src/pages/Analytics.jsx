import React, {
  useEffect,
  useState
} from "react";

import API from "../services/api";

export default function Analytics() {

  const [data, setData] =
    useState(null);

  useEffect(() => {

    API.get("/analytics/1")
      .then((res) =>
        setData(res.data)
      );

  }, []);

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        📊 Analytics Dashboard
      </h1>

      {data && (
        <div className="stats-grid">

          <div className="stat-card">
            <div className="stat-number">
              {data.totalChats}
            </div>
            <div className="stat-label">
              Total Chats
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-number">
              {data.userChats}
            </div>
            <div className="stat-label">
              Your Chats
            </div>
          </div>

        </div>
      )}

    </div>
  );
}