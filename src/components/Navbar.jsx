import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="Quizly home">
        <span className="brand-mark" aria-hidden="true">
          Q
        </span>
        <span>quizly</span>
      </Link>
      <span className="nav-note">
        <span className="nav-dot" aria-hidden="true" />
        Your daily brain boost
      </span>
    </header>
  );
}

export default Navbar;
