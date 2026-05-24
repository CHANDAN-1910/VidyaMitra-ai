import { useState } from "react";

export default function MemorySetup() {

  const [key, setKey] = useState("");
  const [value, setValue] = useState("");

  const saveMemory = async () => {

    await fetch(
      "https://your-backend.com/api/memory/update",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ key, value })
      }
    );

    alert("Memory saved!");
  };

  return (
    <div>

      <h1>🧠 AI Memory Setup</h1>

      <input
        placeholder="Key (e.g. goal)"
        onChange={(e) => setKey(e.target.value)}
      />

      <input
        placeholder="Value (e.g. Become Engineer)"
        onChange={(e) => setValue(e.target.value)}
      />

      <button onClick={saveMemory}>
        Save Memory
      </button>

    </div>
  );
}