import { Link } from 'react-router-dom';

export function Result() {
  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 600, textAlign: 'center' }}>
        <h1>Thanks for exploring BrainPath</h1>
        <p style={{ marginBottom: 32 }}>
          You learned how your brain makes memories, how AI learns like your brain, and how practice
          makes connections stronger. Keep learning and keep practicing.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/learn" className="btn btn-primary">Learn more</Link>
          <Link to="/train" className="btn btn-ghost">Train again</Link>
          <Link to="/quiz" className="btn btn-ghost">Retake quiz</Link>
        </div>
      </div>
    </div>
  );
}