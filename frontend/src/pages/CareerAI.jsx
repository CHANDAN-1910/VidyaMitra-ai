import { useState } from "react";

export default function CareerAI() {

  const [goal, setGoal] = useState("");

  const [skills, setSkills] = useState("");

  const [weakAreas, setWeakAreas] =
    useState("");

  const [result, setResult] = useState("");

  const generatePlan = async () => {

    const res = await fetch(
      "https://your-backend.com/api/career/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          goal,
          skills: skills.split(","),
          weakAreas: weakAreas.split(",")
        })
      }
    );

    const data = await res.json();

    setResult(JSON.stringify(data.career));
  };

  return (
    <div>

      <h1>🎯 AI Career Guidance</h1>

      <input
        placeholder="Your Goal"
        onChange={(e) =>
          setGoal(e.target.value)
        }
      />

      <input
        placeholder="Skills (comma separated)"
        onChange={(e) =>
          setSkills(e.target.value)
        }
      />

      <input
        placeholder="Weak Areas"
        onChange={(e) =>
          setWeakAreas(e.target.value)
        }
      />

      <button onClick={generatePlan}>
        Generate Career Plan
      </button>

      <pre>{result}</pre>

    </div>
  );
}