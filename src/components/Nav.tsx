import { Link } from 'react-router-dom';

export function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="nav-brand">BrainPath</Link>
        <nav className="nav-links">
          <Link to="/learn">Learn</Link>
          <Link to="/train">Train</Link>
          <Link to="/memory">Memory</Link>
          <Link to="/quiz">Quiz</Link>
        </nav>
        <Link to="/quiz" className="nav-cta">Start</Link>
      </div>
    </header>
  );
}