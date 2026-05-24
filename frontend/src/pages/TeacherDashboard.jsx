import { useState, useEffect } from "react";
import axios from "axios";

export default function TeacherDashboard() {

  // =========================
  // STATE
  // =========================
  const [className, setClassName] = useState("");
  const [classes, setClasses] = useState([]);

  const [homework, setHomework] = useState("");
  const [selectedClass, setSelectedClass] = useState("");

  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");

  const [attendance, setAttendance] = useState([]);

  // =========================
  // LOAD CLASSES
  // =========================
  useEffect(() => {
    fetchClasses();
    fetchAttendance();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get("/api/classes");
      setClasses(res.data.classes || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await axios.get("/api/attendance");
      setAttendance(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // CREATE CLASS
  // =========================
  const createClass = async () => {
    if (!className) return;

    await axios.post("/api/classes/create", {
      name: className
    });

    setClassName("");
    fetchClasses();
  };

  // =========================
  // ASSIGN HOMEWORK
  // =========================
  const assignHomework = async () => {
    if (!selectedClass || !homework) return;

    await axios.post("/api/homework/create", {
      classId: selectedClass,
      task: homework
    });

    setHomework("");
    alert("Homework Assigned!");
  };

  // =========================
  // AI ASSISTANT
  // =========================
  const askAI = async () => {
    if (!aiQuery) return;

    const res = await axios.post(
      "/api/ai/tutor",
      { message: aiQuery }
    );

    setAiResponse(res.data.reply);
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-6">
        👨‍🏫 Teacher Dashboard
      </h1>

      {/* =========================
          CREATE CLASS
      ========================= */}
      <div className="p-4 border rounded mb-6">
        <h2 className="text-xl font-semibold">
          ➕ Create Class
        </h2>

        <input
          className="border p-2 mt-2 w-full"
          placeholder="Class Name (e.g. 10A Maths)"
          value={className}
          onChange={(e) =>
            setClassName(e.target.value)
          }
        />

        <button
          className="bg-blue-500 text-white px-4 py-2 mt-2"
          onClick={createClass}
        >
          Create
        </button>
      </div>

      {/* =========================
          ASSIGN HOMEWORK
      ========================= */}
      <div className="p-4 border rounded mb-6">
        <h2 className="text-xl font-semibold">
          📚 Assign Homework
        </h2>

        <select
          className="border p-2 mt-2 w-full"
          onChange={(e) =>
            setSelectedClass(e.target.value)
          }
        >
          <option>Select Class</option>
          {classes.map((c, i) => (
            <option key={i} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <textarea
          className="border p-2 mt-2 w-full"
          placeholder="Homework details..."
          value={homework}
          onChange={(e) =>
            setHomework(e.target.value)
          }
        />

        <button
          className="bg-green-500 text-white px-4 py-2 mt-2"
          onClick={assignHomework}
        >
          Assign
        </button>
      </div>

      {/* =========================
          AI ASSISTANT
      ========================= */}
      <div className="p-4 border rounded mb-6">
        <h2 className="text-xl font-semibold">
          🤖 AI Teaching Assistant
        </h2>

        <input
          className="border p-2 mt-2 w-full"
          placeholder="Ask AI..."
          value={aiQuery}
          onChange={(e) =>
            setAiQuery(e.target.value)
          }
        />

        <button
          className="bg-purple-500 text-white px-4 py-2 mt-2"
          onClick={askAI}
        >
          Ask AI
        </button>

        {aiResponse && (
          <p className="mt-3 bg-gray-100 p-2">
            {aiResponse}
          </p>
        )}
      </div>

      {/* =========================
          ATTENDANCE
      ========================= */}
      <div className="p-4 border rounded">
        <h2 className="text-xl font-semibold">
          📊 Attendance
        </h2>

        {attendance.length === 0 ? (
          <p>No attendance data</p>
        ) : (
          attendance.map((a, i) => (
            <div key={i} className="p-2 border-b">
              <p>Student: {a.studentName}</p>
              <p>Class: {a.className}</p>
              <p>Status: {a.status}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}