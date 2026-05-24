import React, {
  useEffect,
  useState
} from "react";

import API from "../services/api";

export default function AdminAnalytics() {

  // =========================
  // STATE
  // =========================
  const [stats, setStats] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  // =========================
  // FETCH DATA
  // =========================
  useEffect(() => {

    fetchStats();

  }, []);

  const fetchStats =
    async () => {

      try {

        const res =
          await API.get(
            "/admin/stats"
          );

        setStats(
          res.data.analytics
        );

      } catch (error) {

        console.log(
          "Analytics Error:",
          error
        );

      } finally {

        setLoading(false);
      }
    };

  // =========================
  // UI
  // =========================
  return (

    <div className="dashboard">

      <h1 className="dashboard-title">
        📊 Admin Analytics
      </h1>

      {loading ? (

        <p>Loading analytics...</p>

      ) : (

        <div className="stats-grid">

          {/* TOTAL CHATS */}
          <div className="stat-card">

            <h2>
              {stats.totalChats}
            </h2>

            <p>
              Total Chats
            </p>

          </div>

          {/* LAST 24H */}
          <div className="stat-card">

            <h2>
              {stats.last24h}
            </h2>

            <p>
              Chats (24h)
            </p>

          </div>

          {/* ACTIVE USERS */}
          <div className="stat-card">

            <h2>
              {stats.activeUsers}
            </h2>

            <p>
              Active Users
            </p>

          </div>

          {/* MOST USED FEATURE */}
          <div className="stat-card">

            <h2>
              🤖
            </h2>

            <p>
              {stats.mostUsedFeature}
            </p>

          </div>

          {/* REVENUE */}
          <div className="stat-card">

            <h2>
              ₹{stats.monthlyRevenue}
            </h2>

            <p>
              Monthly Revenue
            </p>

          </div>

        </div>
      )}

    </div>
  );
}