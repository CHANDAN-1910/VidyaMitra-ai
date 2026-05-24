// frontend/src/pages/LessonPlayer.jsx

import React from "react";

export default function LessonPlayer() {

  const getLessonAudio = async () => {

    const res = await fetch(
      "http://localhost:5000/api/lesson/generate-audio",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          className: "6",
          subject: "Maths",
          chapter: "Whole Numbers"
        })
      }
    );

    const data = await res.json();

    console.log(data.text);
    console.log(data.audio);

    const audio = new Audio(data.audio);
    audio.play();
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>🎧 AI Audio Lesson Player</h1>

      <button onClick={getLessonAudio}>
        ▶ Play Lesson Audio
      </button>

    </div>
  );
}