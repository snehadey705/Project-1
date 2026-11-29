import { Link, Navigate } from "react-router-dom";
import AnswerReview from "../components/AnswerReview";
import { questions } from "../data/questions";

function ResultPage({ answers, correctAnswers, onRestart, totalQuestions }) {
  const answeredCount = Object.keys(answers).filter(
    (index) => answers[index] !== undefined,
  ).length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  if (answeredCount < totalQuestions) {
    return <Navigate to="/quiz" replace />;
  }

  let message = "Every great mind starts with a question.";
  let headline = "A lovely little learning moment.";
  if (percentage === 100) {
    headline = "Absolutely brilliant.";
    message = "You got every question right. That was a joy to watch.";
  } else if (percentage >= 70) {
    headline = "You really know your stuff.";
    message = "A lovely score — and hopefully a few fun facts to keep.";
  } else if (percentage >= 40) {
    headline = "Curiosity looks good on you.";
    message = "Some right, some surprising. The best part is what you learned.";
  }

  return (
    <div className="results-layout">
      <section className="results-summary">
        <span className="eyebrow">
          <span className="sparkle" aria-hidden="true">✦</span>
          THAT&apos;S A WRAP
        </span>
        <div className="score-orbit">
          <svg className="score-ring" viewBox="0 0 160 160" aria-hidden="true">
            <circle className="score-ring-bg" cx="80" cy="80" r="68" />
            <circle
              className="score-ring-progress"
              cx="80"
              cy="80"
              r="68"
              strokeDasharray={`${(percentage / 100) * 427.26} 427.26`}
            />
          </svg>
          <div className="score-value">
            <strong>{percentage}%</strong>
            <span>YOUR SCORE</span>
          </div>
        </div>
        <h1>{headline}</h1>
        <p className="results-message">{message}</p>
        <div className="score-stats">
          <div className="score-stat">
            <strong>{correctAnswers}<span>/{totalQuestions}</span></strong>
            <span>Correct answers</span>
          </div>
          <div className="stats-divider" />
          <div className="score-stat">
            <strong>{totalQuestions}</strong>
            <span>Questions explored</span>
          </div>
        </div>
        <div className="result-actions">
          <Link className="button button-primary" to="/quiz" onClick={onRestart}>
            Play again
            <span aria-hidden="true">↻</span>
          </Link>
          <Link className="text-link" to="/">Back to home</Link>
        </div>
      </section>
      <AnswerReview answers={answers} questions={questions} />
    </div>
  );
}

export default ResultPage;
