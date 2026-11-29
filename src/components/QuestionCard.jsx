import OptionButton from "./OptionButton";

function QuestionCard({ question, selectedAnswer, onAnswer }) {
  return (
    <section className="question-card" aria-labelledby="question-title">
      <div className="question-heading">
        <span className="category-pill">{question.category}</span>
        <h1 id="question-title">{question.question}</h1>
        <p>Choose the one answer that feels right.</p>
      </div>
      <div className="options-list">
        {question.options.map((option, index) => (
          <OptionButton
            key={option}
            option={option}
            letter={String.fromCharCode(65 + index)}
            selected={selectedAnswer === option}
            onClick={() => onAnswer(option)}
          />
        ))}
      </div>
    </section>
  );
}

export default QuestionCard;
