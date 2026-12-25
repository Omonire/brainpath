import { Link } from 'react-router-dom';

export function Landing() {
  return (
    <div className="page">
      <div className="container">
        <section className="hero">
          <h1>See how your brain learns</h1>
          <p>
            Your brain changes every time you learn something new. This app shows you how that
            works, how AI learns the same way, and how to find what is blocking you.
          </p>
          <div className="hero-actions">
            <Link to="/learn" className="btn btn-primary">Start learning</Link>
            <Link to="/train" className="btn btn-ghost">Try training AI</Link>
          </div>
        </section>

        <section style={{ padding: '40px 0' }}>
          <h2 style={{ textAlign: 'center', marginBottom: 32 }}>What you will do here</h2>
          <div className="grid-3">
            <div className="card">
              <h3>Learn</h3>
              <p>Explore 8 parts of the brain and see how they help you learn and remember.</p>
            </div>
            <div className="card">
              <h3>Train</h3>
              <p>Train a small AI on 3 different tasks and teach it yourself.</p>
            </div>
            <div className="card">
              <h3>Memory</h3>
              <p>Play a memory game that trains your hippocampus.</p>
            </div>
            <div className="card">
              <h3>Quiz</h3>
              <p>Test what you know across 12 questions in 4 categories.</p>
            </div>
          </div>
        </section>

        <section style={{ padding: '40px 0', textAlign: 'center' }}>
          <h2>Why this matters</h2>
          <p style={{ maxWidth: 700, margin: '0 auto 24px' }}>
            When you struggle with a subject, the problem is rarely the subject itself. It is usually
            an earlier skill that is missing. This app helps you find that skill and understand how
            your brain can learn it.
          </p>
          <Link to="/quiz" className="btn btn-primary">Take the quiz</Link>
        </section>
      </div>
    </div>
  );
}