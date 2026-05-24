import { useState } from "react";

import { askTutor } from "../services/tutorService";

export default function Tutor() {

  const [question, setQuestion] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  // =====================================
  // ASK AI FUNCTION
  // =====================================
  const handleAsk = async () => {

    // VALIDATION
    if (!question.trim()) {

      setError("Please enter a question");

      return;
    }

    try {

      setLoading(true);

      setError("");

      setAnswer("");

      const res =
        await askTutor(question);

      setAnswer(
        res.data.reply
      );

    } catch (err) {

      console.error(err);

      setError(
        "Failed to get AI response"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="

      min-h-screen
      bg-slate-950
      text-white
      p-6

    ">

      <div className="

        max-w-4xl
        mx-auto

      ">

        {/* TITLE */}

        <h1 className="

          text-4xl
          md:text-5xl
          font-bold
          text-cyan-400
          mb-6

        ">

          🧠 AI Tutor

        </h1>

        <p className="

          text-slate-300
          mb-6

        ">

          Ask any question from
          Mathematics, Science,
          English, Social, or Telugu.

        </p>

        {/* QUESTION BOX */}

        <textarea

          className="

            w-full
            min-h-[180px]
            p-4
            rounded-xl
            bg-white
            text-black
            outline-none

          "

          placeholder="
Ask your question here...

Example:
Explain photosynthesis step by step
"

          value={question}

          onChange={(e) =>
            setQuestion(
              e.target.value
            )
          }

        />

        {/* ERROR */}

        {error && (

          <p className="

            text-red-400
            mt-3

          ">

            {error}

          </p>

        )}

        {/* BUTTON */}

        <button

          onClick={handleAsk}

          disabled={loading}

          className="

            mt-5
            bg-cyan-500
            hover:bg-cyan-600
            px-8
            py-3
            rounded-xl
            font-semibold
            transition

          "

        >

          {loading
            ? "Thinking..."
            : "Ask AI"}

        </button>

        {/* ANSWER SECTION */}

        <div className="

          mt-8
          bg-slate-900
          border
          border-slate-700
          rounded-2xl
          p-6

        ">

          <h2 className="

            text-2xl
            font-bold
            text-cyan-400
            mb-4

          ">

            🤖 AI Answer

          </h2>

          {answer ? (

            <p className="

              whitespace-pre-wrap
              leading-8
              text-slate-200

            ">

              {answer}

            </p>

          ) : (

            <p className="

              text-slate-400

            ">

              Your AI answer will
              appear here...

            </p>

          )}

        </div>

      </div>

    </div>

  );

}