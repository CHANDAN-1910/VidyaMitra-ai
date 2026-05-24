export default function SubjectCard({

  title,

  description

}) {

  return (

    <div className="

      bg-slate-800
      p-5
      rounded-xl
      shadow-lg
      hover:scale-105
      transition

    ">

      <h2 className="
        text-xl
        font-bold
        text-cyan-400
      ">

        {title}

      </h2>

      <p className="mt-2">

        {description}

      </p>

    </div>

  );

}