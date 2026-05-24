import { useEffect, useState } from "react";

import { io } from "socket.io-client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  ResponsiveContainer
} from "recharts";

// SOCKET CONNECTION
const socket = io(
  "https://your-backend-url.onrender.com",
  {
    transports: ["websocket"]
  }
);

export default function AnalyticsDashboard() {

  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(true);

  // =========================================
  // FETCH INITIAL ANALYTICS
  // =========================================
  useEffect(() => {

    const fetchData = async () => {

      try {

        const res = await fetch(
          "https://your-backend-url.onrender.com/api/analytics/dashboard",
          {
            headers: {
              Authorization:
                `Bearer ${localStorage.getItem("token")}`
            }
          }
        );

        const result = await res.json();

        setData(result || {});

      } catch (error) {

        console.error(
          "Analytics fetch error:",
          error
        );

        setData({});

      } finally {

        setLoading(false);

      }
    };

    fetchData();

  }, []);

  // =========================================
  // REAL-TIME SOCKET LIVE DATA
  // =========================================
  useEffect(() => {

    socket.on("connect", () => {

      console.log(
        "✅ Connected to live analytics server"
      );

    });

    socket.on("liveStats", (liveData) => {

      console.log(
        "📊 Live Stats Received:",
        liveData
      );

      setData((prev) => ({

        ...prev,

        totalUsers:
          liveData.users ||
          prev?.totalUsers ||
          0,

        totalChats:
          liveData.aiUsage ||
          prev?.totalChats ||
          0,

        last7DaysChats:
          liveData.last7DaysChats ||
          prev?.last7DaysChats ||
          0,

        monthlyRevenue:
          liveData.monthlyRevenue ||
          prev?.monthlyRevenue ||
          0

      }));

    });

    socket.on("disconnect", () => {

      console.log(
        "❌ Disconnected from analytics server"
      );

    });

    // CLEANUP
    return () => {

      socket.off("liveStats");

      socket.off("connect");

      socket.off("disconnect");

    };

  }, []);

  // =========================================
  // LOADING STATE
  // =========================================
  if (loading) {

    return (
      <p>
        📊 Loading Analytics Dashboard...
      </p>
    );

  }

  // =========================================
  // SAFE DEFAULTS
  // =========================================
  const safeData = {

    totalUsers:
      data?.totalUsers || 0,

    totalChats:
      data?.totalChats || 0,

    last7DaysChats:
      data?.last7DaysChats || 0,

    monthlyRevenue:
      data?.monthlyRevenue || 0

  };

  // =========================================
  // CHART DATA
  // =========================================
  const chartData = [

    {
      name: "Users",
      value: safeData.totalUsers
    },

    {
      name: "Chats",
      value: safeData.totalChats
    },

    {
      name: "7 Day Chats",
      value: safeData.last7DaysChats
    },

    {
      name: "Revenue",
      value: safeData.monthlyRevenue
    }

  ];

  // =========================================
  // UI
  // =========================================
  return (

    <div style={{ padding: "20px" }}>

      <h1>
        📊 VidyaMitra AI Analytics Dashboard
      </h1>

      {/* ================= SUMMARY CARDS ================= */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "40px"
        }}
      >

        <div style={cardStyle}>
          <h3>👥 Total Users</h3>
          <p>{safeData.totalUsers}</p>
        </div>

        <div style={cardStyle}>
          <h3>🤖 Total AI Chats</h3>
          <p>{safeData.totalChats}</p>
        </div>

        <div style={cardStyle}>
          <h3>📅 Last 7 Days Chats</h3>
          <p>{safeData.last7DaysChats}</p>
        </div>

        <div style={cardStyle}>
          <h3>💰 Monthly Revenue</h3>
          <p>₹{safeData.monthlyRevenue}</p>
        </div>

      </div>

      {/* ================= LINE CHART ================= */}

      <h2>📈 Growth Trend</h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <LineChart data={chartData}>

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <CartesianGrid
            strokeDasharray="3 3"
          />

          <Line
            type="monotone"
            dataKey="value"
            stroke="#4f46e5"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

      {/* ================= BAR CHART ================= */}

      <h2
        style={{
          marginTop: "50px"
        }}
      >
        📊 Performance Overview
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <BarChart data={chartData}>

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#22c55e"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );
}

// =========================================
// CARD STYLE
// =========================================
const cardStyle = {

  background: "#ffffff",

  borderRadius: "16px",

  padding: "20px",

  boxShadow:
    "0 4px 10px rgba(0,0,0,0.1)",

  textAlign: "center"

};