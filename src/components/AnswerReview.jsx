function AnswerReview({ answers, questions }) {
  return (
    <section className="review-section" aria-labelledby="review-title">
      <div className="review-heading">
        <div>
          <span className="eyebrow">THE DETAILS</span>
          <h2 id="review-title">Answer review</h2>
        </div>
        <span className="review-count">{questions.length} questions</span>
      </div>
      <div className="review-list">
        {questions.map((question, index) => {
          const userAnswer = answers[index];
          const isCorrect = userAnswer === question.answer;

          return (
            <article
              className={`review-card ${isCorrect ? "review-correct" : "review-incorrect"}`}
              key={question.question}
            >
              <div className="review-card-top">
                <span className="review-number">
                  QUESTION {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`review-status ${isCorrect ? "status-correct" : "status-incorrect"}`}>
                  <span aria-hidden="true">{isCorrect ? "✓" : "×"}</span>
                  {isCorrect ? "Correct" : "Not quite"}
                </span>
              </div>
              <h3>{question.question}</h3>
              <p>
                Your answer:{" "}
                <strong className={userAnswer ? "" : "unanswered"}>
                  {userAnswer ?? "Not answered"}
                </strong>
              </p>
              {!isCorrect && (
                <p className="correct-answer">
                  Correct answer: <strong>{question.answer}</strong>
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default AnswerReview;
