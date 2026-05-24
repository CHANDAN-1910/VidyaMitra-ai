import { useState } from "react";
import {
  generateExam,
  submitExam
} from "../services/examService";

export default function ExamPage() {

  const [exam, setExam] =
    useState(null);

  const [answers, setAnswers] =
    useState([]);

  const createExam = async () => {

    const res =
      await generateExam({
        className: "class6",
        subject: "maths",
        topic: "Whole Numbers"
      });

    setExam(res.data.exam);

  };

  const submit = async () => {

    const res =
      await submitExam({
        examId: exam._id,
        answers,
        userId: "123"
      });

    alert(
      `Score: ${res.data.score}`
    );

  };

  return (
    <div>

      <h1>🧠 AI Exam System</h1>

      <button onClick={createExam}>
        Generate Exam
      </button>

      {exam && (
        <div>

          <h2>{exam.title}</h2>

          {exam.questions?.map(
            (q, i) => (
              <div key={i}>
                <p>{q.question}</p>

                {q.options.map(
                  (opt, j) => (
                    <label key={j}>
                      <input
                        type="radio"
                        name={i}
                        onChange={() => {
                          const temp =
                            [...answers];
                          temp[i] = opt;
                          setAnswers(temp);
                        }}
                      />
                      {opt}
                    </label>
                  )
                )}
              </div>
            )
          )}

          <button onClick={submit}>
            Submit Exam
          </button>

        </div>
      )}

    </div>
  );
}