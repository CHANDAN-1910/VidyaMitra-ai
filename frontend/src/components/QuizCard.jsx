export default function QuizCard({
  question,
  options,
  selected,
  onSelect
}) {

  return (

    <div className="quiz-card">

      <h3>{question}</h3>

      {options.map((opt, i) => (

        <button
          key={i}
          onClick={() => onSelect(opt)}
        >
          {opt}
        </button>

      ))}

    </div>

  );

}