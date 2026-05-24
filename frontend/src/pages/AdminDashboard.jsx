import { useEffect, useState } from "react";

export default function AdminDashboard() {

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {

      const res = await fetch(
        "https://your-backend.com/api/admin/stats",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      const data = await res.json();

      setStats(data.data);
      setLoading(false);

    } catch (error) {
      console.error("Error fetching admin stats:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        Loading Admin Dashboard...
      </div>
    );
  }

  if (!stats) {
    return (
      <div style={{ padding: "20px", color: "red" }}>
        Failed to load dashboard data
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>

      <h1>📊 Admin Dashboard</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "15px",
        marginTop: "20px"
      }}>

        <div style={cardStyle}>
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>

        <div style={cardStyle}>
          <h3>Free Users</h3>
          <p>{stats.freeUsers}</p>
        </div>

        <div style={cardStyle}>
          <h3>Paid Users</h3>
          <p>{stats.paidUsers}</p>
        </div>

        <div style={cardStyle}>
          <h3>Total Chats</h3>
          <p>{stats.totalChats}</p>
        </div>

        <div style={cardStyle}>
          <h3>Last 24h Chats</h3>
          <p>{stats.last24hChats}</p>
        </div>

        <div style={cardStyle}>
          <h3>💰 Estimated Revenue</h3>
          <p>₹{stats.estimatedRevenue || 0}</p>
        </div>

      </div>

    </div>
  );
}

const cardStyle = {
  padding: "15px",
  borderRadius: "10px",
  background: "#f5f5f5",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};