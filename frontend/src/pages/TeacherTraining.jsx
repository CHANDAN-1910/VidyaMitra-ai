import {
  useEffect,
  useState
} from "react";

import {
  getCourses,
  generateLessonPlan
} from "../services/teacherTrainingService";

export default function TeacherTraining() {

  const [courses, setCourses] =
    useState([]);

  const [lesson, setLesson] =
    useState("");

  useEffect(() => {

    getCourses()
      .then((res) => {

        setCourses(
          res.data.courses
        );

      });

  }, []);

  const createLesson =
    async () => {

      const res =
        await generateLessonPlan({

          className: "Class 6",

          subject: "Mathematics",

          topic: "Whole Numbers"

        });

      setLesson(
        res.data.lesson
      );

    };

  return (
    <div>

      <h1>
        👨‍🏫 Teacher Training
      </h1>

      <h2>
        Courses
      </h2>

      {courses.map((c, i) => (
        <div key={i}>
          <h3>{c.title}</h3>
          <p>{c.description}</p>
        </div>
      ))}

      <button
        onClick={createLesson}
      >
        Generate Lesson Plan
      </button>

      <pre>{lesson}</pre>

    </div>
  );
}