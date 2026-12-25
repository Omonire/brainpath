import { useState } from 'react';
import { Link } from 'react-router-dom';

type Q = { q: string; options: string[]; answer: number; explain: string; category: string };

const QUESTIONS: Q[] = [
  { q: 'What is neuroplasticity?', options: ['The brain can change and grow', 'The brain stops growing at age 25', 'Only children can learn new things', 'Neurons never connect'], answer: 0, explain: 'Neuroplasticity means your brain can change, grow, and form new connections at any age.', category: 'Brain basics' },
  { q: 'What do neurons do?', options: ['Store fat', 'Send signals to each other', 'Pump blood', 'Filter air'], answer: 1, explain: 'Neurons are tiny cells that send signals. They connect to form pathways in your brain.', category: 'Brain basics' },
  { q: 'How does AI learn?', options: ['By being programmed with all answers', 'By trying, failing, and adjusting', 'By copying human brains exactly', 'By reading books'], answer: 1, explain: 'AI learns by trying, making mistakes, and adjusting its connections. Just like your brain.', category: 'AI basics' },
  { q: 'Which part of the brain helps make new memories?', options: ['Cerebellum', 'Amygdala', 'Hippocampus', 'Prefrontal cortex'], answer: 2, explain: 'The hippocampus helps you make new memories. It is shaped like a seahorse.', category: 'Brain parts' },
  { q: 'Why do we practice skills?', options: ['To make connections stronger', 'To waste time', 'To avoid mistakes', 'Because teachers say so'], answer: 0, explain: 'Practice can strengthen the connections between neurons and make skills easier to recall.', category: 'Learning' },
  { q: 'What happens when you make a mistake while learning?', options: ['Your brain deletes the skill', 'You receive feedback that can help you adjust', 'Neurons stop working', 'Nothing changes'], answer: 1, explain: 'Mistakes can reveal what needs to change. Feedback and another attempt help you refine what you are learning.', category: 'Learning' },
  { q: 'Which brain part handles emotions like fear?', options: ['Hippocampus', 'Cerebellum', 'Prefrontal cortex', 'Amygdala'], answer: 3, explain: 'The amygdala is involved in processing emotions such as fear and excitement.', category: 'Brain parts' },
  { q: 'What is a neural network in AI?', options: ['A type of brain surgery', 'Layers of connected nodes that learn patterns', 'A computer virus', 'A social media app'], answer: 1, explain: 'A neural network is layers of connected nodes (like neurons) that learn patterns from data.', category: 'AI basics' },
  { q: 'Which part of the brain helps you focus and plan?', options: ['Amygdala', 'Prefrontal cortex', 'Cerebellum', 'Hippocampus'], answer: 1, explain: 'The prefrontal cortex helps you focus, plan, and make decisions.', category: 'Brain parts' },
  { q: 'Why is repetition important for memory?', options: ['It bores you into remembering', 'It can help strengthen useful neural connections', 'It deletes old memories', 'It only works for children'], answer: 1, explain: 'Repeated practice can strengthen the connections involved in remembering and using information.', category: 'Learning' },
  { q: 'How many neurons does a human brain have?', options: ['About 86 billion', 'About 1 million', 'About 1 trillion', 'About 1 thousand'], answer: 0, explain: 'A typical estimate is about 86 billion neurons in the human brain.', category: 'Brain basics' },
  { q: 'What does the cerebellum do?', options: ['Makes memories', 'Handles emotions', 'Helps movement and balance', 'Plans decisions'], answer: 2, explain: 'The cerebellum helps coordinate movement and balance, and supports motor learning.', category: 'Brain parts' },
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
        <div className="container quiz-container">
          <div className="page-intro">
            <span className="eyebrow">CHECK YOUR UNDERSTANDING</span>
            <h1>Brain quiz</h1>
            <p>Pick a topic and test what you have discovered. You will get explanations after each round.</p>
          </div>
          <div className="card quiz-setup">
            <div className="quiz-setup-heading">
              <div><span className="eyebrow">MAKE IT YOURS</span><h2>Choose a category</h2></div>
              <span className="question-count">{filtered.length} questions</span>
            </div>
            <div className="category-list" role="group" aria-label="Quiz category">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" aria-pressed={category === c} className={`btn ${category === c ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
            <p className="quiz-hint">Choose a topic, then start whenever you are ready.</p>
            <button className="btn btn-primary quiz-start" onClick={start}>Start quiz <span aria-hidden="true">↗</span></button>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const pct = Math.round((score / filtered.length) * 100);
    return (
      <div className="page">
        <div className="container quiz-container">
          <div className="page-intro"><span className="eyebrow">ROUND COMPLETE</span><h1>Your result</h1><p>Here is what you got right and what to revisit.</p></div>
          <div className="card quiz-score-card">
            <span className="score-label">YOUR SCORE</span>
            <p className="quiz-score">{score}<span>/{filtered.length}</span></p>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
            <p>{pct === 100 ? 'Perfect! You know how brains learn.' : pct >= 70 ? 'Good job! Keep learning.' : 'Keep practicing. Every attempt helps you learn.'}</p>
          </div>
          <div className="quiz-review">
            <h2>Review your answers</h2>
            {filtered.map((item, i) => (
              <div key={i} className="card review-card">
                <p className="review-question">{String(i + 1).padStart(2, '0')} · {item.q}</p>
                <p className={answers[i] === item.answer ? 'review-correct' : 'review-incorrect'}>Your answer: {item.options[answers[i]]} {answers[i] === item.answer ? '✓' : '✕'}</p>
                {answers[i] !== item.answer && <p className="review-answer">Correct answer: {item.options[item.answer]}</p>}
                <p className="review-explanation">{item.explain}</p>
              </div>
            ))}
          </div>
          <div className="page-actions">
            <button className="btn btn-primary" onClick={start}>Try again</button>
            <button className="btn btn-ghost" onClick={() => setStarted(false)}>Change category</button>
            <Link to="/result" state={{ score, total: filtered.length, category }} className="btn btn-ghost">View learning summary ↗</Link>
            <Link to="/learn" className="btn btn-ghost">Learn more</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container quiz-container">
        <div className="page-intro">
          <span className="eyebrow">{q.category.toUpperCase()}</span>
          <h1>Brain quiz</h1>
          <p>Question {current + 1} of {filtered.length}. Take your time.</p>
        </div>
        <div className="quiz-progress-meta"><span>QUESTION {String(current + 1).padStart(2, '0')}</span><span>{Math.round(((current + 1) / filtered.length) * 100)}% COMPLETE</span></div>
        <div className="progress-track quiz-progress"><div className="progress-fill" style={{ width: `${((current + 1) / filtered.length) * 100}%` }} /></div>
        <div className="card quiz-question-card">
          <h2>{q.q}</h2>
          <div className="quiz-options">
            {q.options.map((opt, i) => (
              <button key={i} type="button" aria-pressed={selected === i} className={`quiz-option ${selected === i ? 'selected' : ''}`} onClick={() => setSelected(i)}>
                <span className="option-letter">{String.fromCharCode(65 + i)}</span><span>{opt}</span><span className="option-check" aria-hidden="true">{selected === i ? '✓' : ''}</span>
              </button>
            ))}
          </div>
          <button className="btn btn-primary quiz-submit" onClick={submit} disabled={selected === null}> {current + 1 === filtered.length ? 'Finish quiz' : 'Next question'} <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </div>
  );
}