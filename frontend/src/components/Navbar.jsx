import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      className="
        flex
        justify-between
        items-center
        px-6
        py-4
        bg-slate-900
        border-b
        border-slate-700
        sticky
        top-0
        z-50
      "
    >
      {/* LOGO */}
      <Link to="/">
        <h1
          className="
            text-2xl
            md:text-3xl
            font-bold
            text-cyan-400
          "
        >
          VidyaMitra AI
        </h1>
      </Link>

      {/* NAV LINKS */}
      <div
        className="
          flex
          items-center
          gap-4
          md:gap-6
          text-sm
          md:text-base
          font-medium
        "
      >
        <Link
          to="/"
          className="
            hover:text-cyan-400
            transition
          "
        >
          Home
        </Link>

        <Link
          to="/dashboard"
          className="
            hover:text-cyan-400
            transition
          "
        >
          Dashboard
        </Link>

        <Link
          to="/subjects"
          className="
            hover:text-cyan-400
            transition
          "
        >
          Subjects
        </Link>

        <Link
          to="/tutor"
          className="
            hover:text-cyan-400
            transition
          "
        >
          AI Tutor
        </Link>

        <Link
          to="/quiz"
          className="
            hover:text-cyan-400
            transition
          "
        >
          Quiz
        </Link>

        <Link
          to="/subscription"
          className="
            bg-cyan-500
            hover:bg-cyan-600
            px-4
            py-2
            rounded-lg
            transition
          "
        >
          Plans
        </Link>
      </div>
    </nav>
  );
}