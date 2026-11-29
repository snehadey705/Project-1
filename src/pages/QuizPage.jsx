import { Navigate, useNavigate } from "react-router-dom";
import QuestionCard from "../components/QuestionCard";
import ProgressBar from "../components/ProgressBar";
import { questions } from "../data/questions";

function QuizPage({
  answers,
  currentQuestion,
  onAnswer,
  onQuestionChange,
  totalQuestions,
}) {
  const navigate = useNavigate();

  if (currentQuestion < 0 || currentQuestion >= totalQuestions) {
    return <Navigate to="/" replace />;
  }

  const question = questions[currentQuestion];
  const isLastQuestion = currentQuestion === totalQuestions - 1;
  const hasSelectedAnswer = answers[currentQuestion] !== undefined;

  function goNext() {
    if (!hasSelectedAnswer) return;
    if (isLastQuestion) {
      navigate("/result");
    } else {
      onQuestionChange((index) => index + 1);
    }
  }

  return (
    <section className="quiz-layout">
      <div className="quiz-topline">
        <span className="eyebrow">GENERAL KNOWLEDGE</span>
        <span className="question-count">
          <strong>{String(currentQuestion + 1).padStart(2, "0")}</strong>
          <span> / {String(totalQuestions).padStart(2, "0")}</span>
        </span>
      </div>
      <ProgressBar current={currentQuestion + 1} total={totalQuestions} />
      <QuestionCard
        question={question}
        selectedAnswer={answers[currentQuestion]}
        onAnswer={onAnswer}
      />
      <div className="quiz-navigation">
        <button
          className="button button-secondary"
          type="button"
          disabled={currentQuestion === 0}
          onClick={() => onQuestionChange((index) => index - 1)}
        >
          <span aria-hidden="true">←</span>
          Previous
        </button>
        <span className="save-note">
          {hasSelectedAnswer ? "Answer saved" : "Choose an answer to continue"}
        </span>
        <button
          className="button button-primary next-button"
          type="button"
          disabled={!hasSelectedAnswer}
          onClick={goNext}
        >
          {isLastQuestion ? "See my results" : "Next question"}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

export default QuizPage;
