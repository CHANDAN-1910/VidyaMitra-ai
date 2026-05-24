import SubjectCard from "../components/SubjectCard";

export default function Subjects() {

  const subjects = [

    {
      title: "Mathematics",
      description: "AP State syllabus maths"
    },

    {
      title: "Science",
      description: "Physics + Biology"
    },

    {
      title: "English",
      description: "Grammar + Lessons"
    },

    {
      title: "Social",
      description: "History + Civics"
    },

    {
      title: "Telugu",
      description: "AP Telugu syllabus"
    }

  ];

  return (

    <div className="p-6">

      <h1
        className="
          text-4xl
          font-bold
          mb-6
        "
      >
        📚 Subjects
      </h1>

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
      >

        {subjects.map((subject) => (

          <SubjectCard
            key={subject.title}
            title={subject.title}
            description={subject.description}
          />

        ))}

      </div>

    </div>

  );

}