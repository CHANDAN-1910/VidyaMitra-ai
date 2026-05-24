import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ClassSelection() {
  const navigate = useNavigate();

  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);

  // 📚 Andhra Pradesh State Board (Classes 6–10)
  const classes = ["6", "7", "8", "9", "10"];

  const subjects = [
    "Maths",
    "Science",
    "Social",
    "English",
    "Telugu"
  ];

  // 📘 Mock chapters (later will come from backend AP syllabus DB)
  const chapters = {
    Maths: [
      "Knowing Our Numbers",
      "Whole Numbers",
      "Integers"
    ],
    Science: [
      "Food and Its Sources",
      "Materials",
      "Motion"
    ],
    Social: [
      "Our Earth",
      "History Basics"
    ],
    English: [
      "Grammar Basics",
      "Reading Comprehension"
    ],
    Telugu: [
      "Grammar",
      "Poems"
    ]
  };

  const handleLearn = (chapter) => {
    navigate("/learn", {
      state: {
        class: selectedClass,
        subject: selectedSubject,
        chapter
      }
    });
  };

  return (
    <div style={styles.container}>
      
      <h1 style={styles.title}>
        📚 VidyaMitra AI Learning Path
      </h1>

      {/* CLASS SELECTION */}
      <div style={styles.section}>
        <h2>🎓 Select Class</h2>
        <div style={styles.row}>
          {classes.map((cls) => (
            <button
              key={cls}
              onClick={() => {
                setSelectedClass(cls);
                setSelectedSubject(null);
              }}
              style={{
                ...styles.button,
                background:
                  selectedClass === cls
                    ? "#4CAF50"
                    : "#fff"
              }}
            >
              Class {cls}
            </button>
          ))}
        </div>
      </div>

      {/* SUBJECT SELECTION */}
      {selectedClass && (
        <div style={styles.section}>
          <h2>📘 Select Subject</h2>

          <div style={styles.row}>
            {subjects.map((sub) => (
              <button
                key={sub}
                onClick={() =>
                  setSelectedSubject(sub)
                }
                style={{
                  ...styles.button,
                  background:
                    selectedSubject === sub
                      ? "#2196F3"
                      : "#fff"
                }}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* CHAPTER SELECTION */}
      {selectedSubject && (
        <div style={styles.section}>
          <h2>📖 Select Chapter</h2>

          <div style={styles.column}>
            {chapters[selectedSubject].map(
              (ch, index) => (
                <div
                  key={index}
                  style={styles.card}
                >
                  <span>
                    Chapter {index + 1}: {ch}
                  </span>

                  <button
                    onClick={() =>
                      handleLearn(ch)
                    }
                    style={styles.learnBtn}
                  >
                    🚀 Learn
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#f5f7fb",
    minHeight: "100vh"
  },

  title: {
    textAlign: "center",
    marginBottom: "30px"
  },

  section: {
    marginBottom: "30px"
  },

  row: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap"
  },

  column: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  button: {
    padding: "10px 15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    cursor: "pointer"
  },

  card: {
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  },

  learnBtn: {
    padding: "8px 12px",
    background: "#ff5722",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};