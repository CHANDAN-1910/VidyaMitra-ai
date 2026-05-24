import { useState, useEffect } from "react";
import {
  getChapters,
  generateLesson
} from "../services/syllabusService";

export default function SyllabusPage() {

  const [chapters, setChapters] =
    useState([]);

  const [lesson, setLesson] =
    useState("");

  useEffect(() => {

    getChapters("class6", "maths")
      .then(res => {
        setChapters(res.data.data);
      });

  }, []);

  const handleLesson = (chapter) => {

    generateLesson({
      className: "class6",
      subject: "maths",
      chapterNumber: chapter.chapter
    }).then(res => {
      setLesson(
        JSON.stringify(
          res.data.lesson
        )
      );
    });

  };

  return (
    <div>

      <h1>📚 AP Syllabus</h1>

      {chapters.map((c, i) => (
        <div key={i}>
          <h3>{c.title}</h3>

          <button
            onClick={() =>
              handleLesson(c)
            }
          >
            Generate AI Lesson
          </button>

        </div>
      ))}

      <pre>{lesson}</pre>

    </div>
  );
}