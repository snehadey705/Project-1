import { Link } from "react-router-dom";

function StartPage({ onStart }) {
  return (
    <section className="start-layout">
      <div className="hero-copy">
        <span className="eyebrow">
          <span className="sparkle" aria-hidden="true">✦</span>
          A LITTLE CURIOSITY GOES A LONG WAY
        </span>
        <h1>
          Ready to give
          <br />
          your brain a <span>little stretch?</span>
        </h1>
        <p className="hero-description">
          Ten fun questions. A few new things to learn. One satisfying way to
          spend a couple of minutes.
        </p>
        <Link className="button button-primary start-button" to="/quiz" onClick={onStart}>
          Let&apos;s play
          <span aria-hidden="true">→</span>
        </Link>
        <div className="hero-note">
          <span className="avatar-stack" aria-hidden="true">
            <span>J</span>
            <span>M</span>
            <span>A</span>
          </span>
          <span>Good questions make good moments.</span>
        </div>
      </div>
      <aside className="welcome-card" aria-label="Quiz instructions">
        <div className="welcome-card-top">
          <div className="bulb-icon" aria-hidden="true">✳</div>
          <span className="card-kicker">A QUICK HEADS-UP</span>
        </div>
        <h2>Make yourself<br />comfortable.</h2>
        <p>No timer, no pressure. Just you and a handful of curious questions.</p>
        <div className="instruction-list">
          <div className="instruction-row">
            <span className="instruction-icon" aria-hidden="true">01</span>
            <span>Pick one answer for each question</span>
          </div>
          <div className="instruction-row">
            <span className="instruction-icon" aria-hidden="true">02</span>
            <span>Go back anytime to change your mind</span>
          </div>
          <div className="instruction-row">
            <span className="instruction-icon" aria-hidden="true">03</span>
            <span>See how you did and review every answer</span>
          </div>
        </div>
        <div className="card-footer">
          <span>10 questions</span>
          <span className="footer-separator">•</span>
          <span>About 3 minutes</span>
        </div>
      </aside>
    </section>
  );
}

export default StartPage;
