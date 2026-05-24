import { useState } from "react";

export default function AICourseGenerator() {

  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("beginner");
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/courses/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            topic,
            level   // 👈 NEW FIELD ADDED
          })
        }
      );

      const data = await res.json();

      setCourse(data.course);

    } catch (error) {
      console.error("Error generating course:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>🧠 AI Course Generator</h1>

      {/* TOPIC INPUT */}
      <input
        type="text"
        placeholder="Enter topic (e.g., Java, Python)"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        style={{
          padding: "10px",
          marginTop: "10px",
          width: "300px"
        }}
      />

      <br /><br />

      {/* LEVEL SELECT */}
      <select
        value={level}
        onChange={(e) => setLevel(e.target.value)}
        style={{
          padding: "10px",
          width: "200px"
        }}
      >
        <option value="beginner">🟢 Beginner</option>
        <option value="intermediate">🟡 Intermediate</option>
        <option value="advanced">🔴 Advanced</option>
      </select>

      <br /><br />

      {/* GENERATE BUTTON */}
      <button
        onClick={generate}
        disabled={!topic || loading}
        style={{
          padding: "10px 20px",
          cursor: "pointer"
        }}
      >
        {loading ? "Generating..." : "Generate Course"}
      </button>

      <hr />

      {/* OUTPUT */}
      {course && (
        <pre style={{ whiteSpace: "pre-wrap" }}>
          {JSON.stringify(course, null, 2)}
        </pre>
      )}

    </div>
  );
}