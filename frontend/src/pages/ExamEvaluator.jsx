import { useState } from "react";

export default function ExamEvaluator() {

  const [subject, setSubject] = useState("");

  const [questions, setQuestions] = useState([
    { question: "", answer: "" }
  ]);

  const handleChange = (i, field, value) => {

    const updated = [...questions];

    updated[i][field] = value;

    setQuestions(updated);
  };

  const submitExam = async () => {

    const res = await fetch(
      "https://your-backend.com/api/exam/evaluate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          subject,
          questions
        })
      }
    );

    const data = await res.json();

    alert("Score: " + data.exam.totalScore);
  };

  return (
    <div>

      <h1>🧠 AI Exam Evaluator</h1>

      <input
        placeholder="Subject"
        onChange={(e) => setSubject(e.target.value)}
      />

      {questions.map((q, i) => (
        <div key={i}>

          <input
            placeholder="Question"
            onChange={(e) =>
              handleChange(i, "question", e.target.value)
            }
          />

          <input
            placeholder="Answer"
            onChange={(e) =>
              handleChange(i, "answer", e.target.value)
            }
          />

        </div>
      ))}

      <button onClick={submitExam}>
        Evaluate Exam
      </button>

    </div>
  );
}