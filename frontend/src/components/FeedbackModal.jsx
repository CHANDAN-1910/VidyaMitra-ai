import { useState } from "react";

import { FaStar } from "react-icons/fa";

export default function FeedbackModal() {

  const [message, setMessage] =
    useState("");

  const [rating, setRating] =
    useState(5);

  const [hover, setHover] =
    useState(null);

  const submitFeedback = async () => {

    try {

      const res = await fetch(
        "/api/feedback",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            message,
            rating
          })
        }
      );

      const data = await res.json();

      if (data.success) {

        alert("✅ Feedback submitted!");

        setMessage("");
        setRating(5);

      } else {

        alert("❌ Failed to submit");

      }

    } catch (error) {

      console.error(error);

      alert("Server error");

    }

  };

  return (

    <div
      className="
        max-w-md
        mx-auto
        bg-white
        shadow-xl
        rounded-2xl
        p-6
        space-y-4
      "
    >

      <h2
        className="
          text-2xl
          font-bold
          text-center
        "
      >
        ⭐ Feedback
      </h2>

      {/* STAR RATING */}

      <div
        className="
          flex
          justify-center
          gap-2
        "
      >

        {[1, 2, 3, 4, 5].map((star) => (

          <FaStar
            key={star}
            size={32}
            className="
              cursor-pointer
              transition-all
              duration-200
            "
            color={
              star <= (hover || rating)
                ? "#FFD700"
                : "#D1D5DB"
            }
            onClick={() =>
              setRating(star)
            }
            onMouseEnter={() =>
              setHover(star)
            }
            onMouseLeave={() =>
              setHover(null)
            }
          />

        ))}

      </div>

      {/* TEXTAREA */}

      <textarea
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        placeholder="
          Tell us your experience...
        "
        className="
          w-full
          border
          rounded-xl
          p-3
          outline-none
          focus:ring-2
          focus:ring-purple-500
          min-h-[120px]
        "
      />

      {/* BUTTON */}

      <button
        onClick={submitFeedback}
        className="
          w-full
          bg-purple-600
          hover:bg-purple-700
          text-white
          py-3
          rounded-xl
          font-semibold
          transition-all
        "
      >
        Submit Feedback
      </button>

    </div>

  );

}