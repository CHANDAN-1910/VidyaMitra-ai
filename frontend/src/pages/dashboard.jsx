import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Dashboard() {

  const navigate = useNavigate();

  // =========================================
  // DASHBOARD CARDS
  // =========================================
  const cards = [

    {
      title: "💬 AI Chat",
      desc: "Ask anything to AI tutor",
      route: "/chat",
      color: "#06B6D4"
    },

    {
      title: "📝 Notes Generator",
      desc: "Create smart study notes",
      route: "/notes",
      color: "#8B5CF6"
    },

    {
      title: "🧠 Quiz Generator",
      desc: "Generate MCQ tests instantly",
      route: "/quiz",
      color: "#10B981"
    },

    {
      title: "📄 PDF Explainer",
      desc: "Summarize PDF with AI",
      route: "/pdf",
      color: "#F59E0B"
    },

    {
      title: "🖼 Image Solver",
      desc: "Solve image-based questions",
      route: "/image-solver",
      color: "#EF4444"
    },

    {
      title: "📄 Resume Analyzer",
      desc: "AI career improvement tool",
      route: "/resume",
      color: "#EC4899"
    },

    {
      title: "📊 Progress Tracker",
      desc: "Track your learning growth",
      route: "/progress",
      color: "#14B8A6"
    },

    {
      title: "🛠 Admin Panel",
      desc: "Platform analytics dashboard",
      route: "/admin",
      color: "#6366F1"
    }

  ];

  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 30
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: 0.6
      }}

      style={{

        minHeight: "100vh",

        padding: "30px",

        background:
          "linear-gradient(to bottom right, #0F172A, #111827)",

        color: "white"

      }}

    >

      {/* =========================================
          HEADER
      ========================================= */}

      <motion.div

        initial={{
          opacity: 0,
          y: -20
        }}

        animate={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: 0.5
        }}

        style={{
          marginBottom: "35px"
        }}

      >

        <h1
          style={{

            fontSize: "38px",

            fontWeight: "bold",

            marginBottom: "10px",

            textAlign: "center",

            background:
              "linear-gradient(90deg, #06B6D4, #8B5CF6)",

            WebkitBackgroundClip: "text",

            WebkitTextFillColor: "transparent"

          }}
        >

          🤖 VidyaMitra AI Dashboard

        </h1>

        <p
          style={{

            textAlign: "center",

            color: "#CBD5E1",

            fontSize: "16px"

          }}
        >

          Welcome back! Continue your AI-powered learning journey 🚀

        </p>

      </motion.div>

      {/* =========================================
          STATS SECTION
      ========================================= */}

      <div

        style={{

          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",

          gap: "20px",

          marginBottom: "35px"

        }}

      >

        {/* AI QUESTIONS */}
        <div

          style={{

            background: "#1E293B",

            padding: "20px",

            borderRadius: "18px",

            boxShadow:
              "0 10px 25px rgba(0,0,0,0.25)"

          }}

        >

          <h2
            style={{
              marginBottom: "10px"
            }}
          >

            💬 AI Questions

          </h2>

          <h1
            style={{

              fontSize: "32px",

              color: "#06B6D4"

            }}
          >

            23

          </h1>

          <p
            style={{
              opacity: 0.7
            }}
          >

            Questions asked today

          </p>

        </div>

        {/* QUIZZES */}
        <div

          style={{

            background: "#1E293B",

            padding: "20px",

            borderRadius: "18px",

            boxShadow:
              "0 10px 25px rgba(0,0,0,0.25)"

          }}

        >

          <h2
            style={{
              marginBottom: "10px"
            }}
          >

            📝 Quizzes Completed

          </h2>

          <h1
            style={{

              fontSize: "32px",

              color: "#10B981"

            }}
          >

            14

          </h1>

          <p
            style={{
              opacity: 0.7
            }}
          >

            Practice tests completed

          </p>

        </div>

        {/* SCORE */}
        <div

          style={{

            background: "#1E293B",

            padding: "20px",

            borderRadius: "18px",

            boxShadow:
              "0 10px 25px rgba(0,0,0,0.25)"

          }}

        >

          <h2
            style={{
              marginBottom: "10px"
            }}
          >

            📊 Learning Score

          </h2>

          <h1
            style={{

              fontSize: "32px",

              color: "#F59E0B"

            }}
          >

            87%

          </h1>

          <p
            style={{
              opacity: 0.7
            }}
          >

            Overall performance

          </p>

        </div>

      </div>

      {/* =========================================
          FEATURE CARDS
      ========================================= */}

      <div

        style={{

          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit, minmax(240px, 1fr))",

          gap: "22px"

        }}

      >

        {cards.map((card, index) => (

          <motion.div

            key={index}

            whileHover={{
              scale: 1.05,
              y: -6
            }}

            whileTap={{
              scale: 0.97
            }}

            onClick={() =>
              navigate(card.route)
            }

            style={{

              background: "#1E293B",

              padding: "24px",

              borderRadius: "20px",

              cursor: "pointer",

              border:
                `1px solid ${card.color}`,

              boxShadow:
                "0 12px 30px rgba(0,0,0,0.25)",

              transition: "0.3s"

            }}

          >

            {/* TITLE */}
            <h2

              style={{

                fontSize: "20px",

                fontWeight: "bold",

                marginBottom: "12px",

                color: card.color

              }}

            >

              {card.title}

            </h2>

            {/* DESCRIPTION */}
            <p

              style={{

                fontSize: "14px",

                color: "#CBD5E1",

                lineHeight: "1.6"

              }}

            >

              {card.desc}

            </p>

          </motion.div>

        ))}

        {/* =========================================
            PREMIUM CARD
        ========================================= */}

        <motion.div

          whileHover={{
            scale: 1.07,
            y: -8
          }}

          whileTap={{
            scale: 0.96
          }}

          onClick={() =>
            navigate("/pricing")
          }

          style={{

            padding: "24px",

            borderRadius: "20px",

            cursor: "pointer",

            background:
              "linear-gradient(135deg, #7C3AED, #06B6D4)",

            boxShadow:
              "0 15px 35px rgba(0,0,0,0.35)"

          }}

        >

          <h2

            style={{

              fontSize: "22px",

              fontWeight: "bold",

              marginBottom: "12px"

            }}

          >

            💎 Upgrade Plan

          </h2>

          <p

            style={{

              fontSize: "14px",

              lineHeight: "1.6",

              opacity: 0.95

            }}

          >

            Unlock unlimited AI features,
            premium quizzes, PDF tools,
            and advanced learning analytics.

          </p>

          <button

            style={{

              marginTop: "18px",

              padding:
                "10px 18px",

              border: "none",

              borderRadius: "10px",

              background: "white",

              color: "#111827",

              fontWeight: "bold",

              cursor: "pointer"

            }}

          >

            View Plans

          </button>

        </motion.div>

      </div>

    </motion.div>

  );

}