import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import StartPage from "./pages/StartPage";
import QuizPage from "./pages/QuizPage";
import ResultPage from "./pages/ResultPage";
import { questions } from "./data/questions";

function App() {
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": "Quizly — A little quiz, a lot of fun",
      "/quiz": "Take the quiz — Quizly",
      "/result": "Your results — Quizly",
    };
    document.title = titles[location.pathname] ?? titles["/"];
  }, [location.pathname]);

  function startQuiz() {
    setAnswers({});
    setCurrentQuestion(0);
  }

  function selectAnswer(option) {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion]: option,
    }));
  }

  const correctAnswers = questions.filter(
    (question, index) => answers[index] === question.answer,
  ).length;

  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route
            path="/"
            element={<StartPage onStart={startQuiz} />}
          />
          <Route
            path="/quiz"
            element={
              <QuizPage
                answers={answers}
                currentQuestion={currentQuestion}
                onAnswer={selectAnswer}
                onQuestionChange={setCurrentQuestion}
                totalQuestions={questions.length}
              />
            }
          />
          <Route
            path="/result"
            element={
              <ResultPage
                answers={answers}
                correctAnswers={correctAnswers}
                onRestart={startQuiz}
                totalQuestions={questions.length}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span>Made for curious minds.</span>
        <span>Take a breath, trust what you know.</span>
      </footer>
    </div>
  );
}

export default App;
