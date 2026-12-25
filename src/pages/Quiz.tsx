import { useState } from 'react';
import { Link } from 'react-router-dom';

type Q = { q: string; options: string[]; answer: number; explain: string; category: string };

const QUESTIONS: Q[] = [
  { q: 'What is neuroplasticity?', options: ['The brain can change and grow', 'The brain stops growing at age 25', 'Only children can learn new things', 'Neurons never connect'], answer: 0, explain: 'Neuroplasticity means your brain can change, grow, and form new connections at any age.', category: 'Brain basics' },
  { q: 'What do neurons do?', options: ['Store fat', 'Send signals to each other', 'Pump blood', 'Filter air'], answer: 1, explain: 'Neurons are tiny cells that send signals. They connect to form pathways in your brain.', category: 'Brain basics' },
  { q: 'How does AI learn?', options: ['By being programmed with all answers', 'By trying, failing, and adjusting', 'By copying human brains exactly', 'By reading books'], answer: 1, explain: 'AI learns by trying, making mistakes, and adjusting its connections. Just like your brain.', category: 'AI basics' },
  { q: 'Which part of the brain helps make new memories?', options: ['Cerebellum', 'Amygdala', 'Hippocampus', 'Prefrontal cortex'], answer: 2, explain: 'The hippocampus helps you make new memories. It is shaped like a seahorse.', category: 'Brain parts' },
  { q: 'Why do we practice skills?', options: ['To make connections stronger', 'To waste time', 'To avoid mistakes', 'Because teachers say so'], answer: 0, explain: 'Practice makes the connections between neurons stronger and faster. That is how you remember things.', category: 'Learning' },
  { q: 'What happens when you make a mistake while learning?', options: ['Your brain deletes the skill', 'Weak connections form', 'Neurons stop working', 'Nothing changes'], answer: 1, explain: 'Mistakes create weak connections. Right answers strengthen them. Both help you learn.', category: 'Learning' },
  { q: 'Which brain part handles emotions like fear?', options: ['Hippocampus', 'Cerebellum', 'Prefrontal cortex', 'Amygdala'], answer: 3, explain: 'The amygdala handles emotions like fear and excitement. It is shaped like an almond.', category: 'Brain parts' },
  { q: 'What is a neural network in AI?', options: ['A type of brain surgery', 'Layers of connected nodes that learn patterns', 'A computer virus', 'A social media app'], answer: 1, explain: 'A neural network is layers of connected nodes (like neurons) that learn patterns from data.', category: 'AI basics' },
  { q: 'Which part of the brain helps you focus and plan?', options: ['Amygdala', 'Prefrontal cortex', 'Cerebellum', 'Hippocampus'], answer: 1, explain: 'The prefrontal cortex helps you focus, plan, and make decisions. It is the last part to grow up.', category: 'Brain parts' },
  { q: 'Why is repetition important for memory?', options: ['It bores you into remembering', 'It makes neuron connections stronger and faster', 'It deletes old memories', 'It only works for children'], answer: 1, explain: 'Repetition strengthens the connections between neurons, making them faster and more reliable.', category: 'Learning' },
  { q: 'How many neurons does a human brain have?', options: ['About 86 billion', 'About 1 million', 'About 1 trillion', 'About 1 thousand'], answer: 0, explain: 'Your brain has about 86 billion neurons. Each can connect to 10,000 others.', category: 'Brain basics' },
  { q: 'What does the cerebellum do?', options: ['Makes memories', 'Handles emotions', 'Helps movement and balance', 'Plans decisions'], answer: 2, explain: 'The cerebellum helps you move and balance. It also helps you learn physical skills like riding a bike.', category: 'Brain parts' },
];

const CATEGORIES = ['All', 'Brain basics', 'Brain parts', 'AI basics', 'Learning'];

export function Quiz() {
  const [category, setCategory] = useState('All');
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const filtered = category === 'All' ? QUESTIONS : QUESTIONS.filter((q) => q.category === category);
  const q = filtered[current];

  const start = () => {
    setStarted(true);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
    setAnswers([]);
  };

  const submit = () => {
    if (selected === null) return;
    const correct = selected === q.answer;
    if (correct) setScore((s) => s + 1);
    setAnswers((a) => [...a, selected]);
    if (current + 1 < filtered.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  if (!started) {
    return (
      <div className="page">
        <div className="container" style={{ maxWidth: 600 }}>
          <h1>Brain quiz</h1>
          <p style={{ marginBottom: 24 }}>Pick a category and test what you know.</p>
          <div className="card" style={{ marginBottom: 24 }}>
            <h3>Category</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
              {CATEGORIES.map((c) => (
                <button key={c} className={`btn ${category === c ? 'btn-primary' : 'btn-ghost'}`} style={{ fontSize: '0.9rem' }} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.9rem', marginTop: 12, color: 'var(--text-2)' }}>
              {filtered.length} questions in this category.
            </p>
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={start}>Start quiz</button>
        </div>
      </div>
    );
  }

  if (showResult) {
    const pct = Math.round((score / filtered.length) * 100);
    return (
      <div className="page">
        <div className="container" style={{ maxWidth: 600 }}>
          <h1>Your result</h1>
          <div className="card" style={{ textAlign: 'center', marginBottom: 24 }}>
            <p style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--blue)' }}>{score}/{filtered.length}</p>
            <p>{pct === 100 ? 'Perfect! You know how brains learn.' : pct >= 70 ? 'Good job! Keep learning.' : 'Keep practicing. You will get there.'}</p>
          </div>
          <div style={{ marginBottom: 24 }}>
            {filtered.map((q, i) => (
              <div key={i} className="card" style={{ marginBottom: 12 }}>
                <p style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 8 }}>{q.q}</p>
                <p style={{ fontSize: '0.9rem', color: answers[i] === q.answer ? 'var(--green)' : 'var(--red)' }}>
                  Your answer: {q.options[answers[i]]} {answers[i] === q.answer ? '✓' : '✕'}
                </p>
                {answers[i] !== q.answer && (
                  <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Correct: {q.options[q.answer]}</p>
                )}
                <p style={{ fontSize: '0.85rem', fontStyle: 'italic', marginTop: 8 }}>{q.explain}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={start}>Try again</button>
            <button className="btn btn-ghost" onClick={() => setStarted(false)}>Change category</button>
            <Link to="/result" state={{ score, total: filtered.length, category }} className="btn btn-ghost">View learning summary ↗</Link><Link to="/learn" className="btn btn-ghost">Learn more</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 600 }}>
        <h1>Brain quiz</h1>
        <p style={{ marginBottom: 24 }}>Question {current + 1} of {filtered.length} — {q.category}</p>
        <div className="card">
          <h2 style={{ marginBottom: 20 }}>{q.q}</h2>
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`quiz-option ${selected === i ? 'selected' : ''}`}
              onClick={() => setSelected(i)}
            >
              {opt}
            </button>
          ))}
          <button className="btn btn-primary" style={{ marginTop: 16, width: '100%' }} onClick={submit} disabled={selected === null}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}