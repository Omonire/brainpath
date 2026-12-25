import { useState } from 'react';

const QUESTIONS = [
  { q: 'What is neuroplasticity?', options: ['The brain can change and grow', 'The brain stops growing at age 25', 'Only children can learn new things', 'Neurons never connect'], answer: 0, explain: 'Neuroplasticity means your brain can change, grow, and form new connections at any age.' },
  { q: 'What do neurons do?', options: ['Store fat', 'Send signals to each other', 'Pump blood', 'Filter air'], answer: 1, explain: 'Neurons are tiny cells that send signals. They connect to form pathways in your brain.' },
  { q: 'How does AI learn?', options: ['By being programmed with all answers', 'By trying, failing, and adjusting', 'By copying human brains exactly', 'By reading books'], answer: 1, explain: 'AI learns by trying, making mistakes, and adjusting its connections. Just like your brain.' },
  { q: 'Which part of the brain helps make new memories?', options: ['Cerebellum', 'Amygdala', 'Hippocampus', 'Prefrontal cortex'], answer: 2, explain: 'The hippocampus helps you make new memories. It is shaped like a seahorse.' },
  { q: 'Why do we practice skills?', options: ['To make connections stronger', 'To waste time', ' To avoid mistakes', 'Because teachers say so'], answer: 0, explain: 'Practice makes the connections between neurons stronger and faster. That is how you remember things.' },
];

export function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const q = QUESTIONS[current];

  const submit = () => {
    if (selected === null) return;
    const correct = selected === q.answer;
    if (correct) setScore((s) => s + 1);
    setAnswers((a) => [...a, selected]);
    if (current + 1 < QUESTIONS.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="page">
        <div className="container" style={{ maxWidth: 600 }}>
          <h1>Your result</h1>
          <div className="card" style={{ textAlign: 'center', marginBottom: 24 }}>
            <p style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--blue)' }}>{score}/{QUESTIONS.length}</p>
            <p>{score === QUESTIONS.length ? 'Perfect! You know how brains learn.' : score >= 3 ? 'Good job! Keep learning.' : 'Keep practicing. You will get there.'}</p>
          </div>
          <div style={{ marginBottom: 24 }}>
            {QUESTIONS.map((q, i) => (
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
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => { setCurrent(0); setSelected(null); setScore(0); setShowResult(false); setAnswers([]); }}>Try again</button>
            <a href="/learn" className="btn btn-ghost">Learn more</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 600 }}>
        <h1>Brain quiz</h1>
        <p style={{ marginBottom: 24 }}>Question {current + 1} of {QUESTIONS.length}</p>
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