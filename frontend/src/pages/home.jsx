import {
  Link
} from "react-router-dom";

export default function Home() {

  return (

    <div className="

      min-h-screen
      flex
      flex-col
      justify-center
      items-center
      text-center
      p-6

    ">

      <h1 className="
        text-6xl
        font-bold
        text-cyan-400
      ">

        VidyaMitra AI

      </h1>

      <p className="
        mt-4
        text-xl
      ">

        AI-powered learning
        platform for AP students

      </p>

      <Link
        to="/subjects"
      >

        <button className="

          mt-6
          bg-cyan-500
          px-6
          py-3
          rounded-xl

        ">

          Start Learning

        </button>

      </Link>

    </div>

  );

}