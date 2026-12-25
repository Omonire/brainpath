import { useState, useCallback } from 'react';

const ITEMS = [
  { id: 'hippocampus', emoji: '🧠', name: 'Hippocampus' },
  { id: 'prefrontal', emoji: '🎯', name: 'Prefrontal cortex' },
  { id: 'amygdala', emoji: '⚡', name: 'Amygdala' },
  { id: 'cerebellum', emoji: '🔄', name: 'Cerebellum' },
  { id: 'neurons', emoji: '✨', name: 'Neurons' },
];

export function Memory() {
  const [sequence, setSequence] = useState<string[]>([]);
  const [userSeq, setUserSeq] = useState<string[]>([]);

  const [active, setActive] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState<'idle' | 'showing' | 'input' | 'correct' | 'wrong'>('idle');
  const [level, setLevel] = useState(1);

  const startGame = useCallback(() => {
    const first = ITEMS[Math.floor(Math.random() * ITEMS.length)].id;
    setSequence([first]);
    setUserSeq([]);
    setScore(0);
    setLevel(1);
    setStatus('showing');
    showSequence([first]);
  }, []);

  const showSequence = (seq: string[]) => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < seq.length) {
        setActive(seq[i]);
        setTimeout(() => setActive(null), 400);
        i++;
      } else {
        clearInterval(interval);
        setStatus('input');
      }
    }, 600);
  };

  const handleClick = (id: string) => {
    if (status !== 'input') return;
    const next = [...userSeq, id];
    setUserSeq(next);
    if (next.length === sequence.length) {
      // check
      const correct = next.every((v, i) => v === sequence[i]);
      if (correct) {
        setStatus('correct');
        const newScore = score + sequence.length;
        setScore(newScore);
        if (newScore > best) setBest(newScore);
        // next level
        setTimeout(() => {
          const extra = ITEMS[Math.floor(Math.random() * ITEMS.length)].id;
          const newSeq = [...sequence, extra];
          setSequence(newSeq);
          setUserSeq([]);
          setLevel((l) => l + 1);
          setStatus('showing');
          showSequence(newSeq);
        }, 1000);
      } else {
        setStatus('wrong');
      }
    }
  };

  const reset = () => {
    setSequence([]);
    setUserSeq([]);
    setStatus('idle');
    setScore(0);
    setLevel(1);
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 600 }}>
        <h1>Memory game</h1>
        <p style={{ marginBottom: 24 }}>
          Watch the sequence of brain parts, then repeat it. This trains your hippocampus — the memory part of
          your brain. AI uses the same idea: it remembers patterns from training data.
        </p>

        <div className="card" style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: 16 }}>
            <div><strong>Level:</strong> {level}</div>
            <div><strong>Score:</strong> {score}</div>
            <div><strong>Best:</strong> {best}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginBottom: 16 }}>
            {ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  border: '2px solid',
                  borderColor: active === item.id ? 'var(--blue)' : 'var(--bg-2)',
                  background: active === item.id ? 'var(--blue)' : 'var(--bg-2)',
                  color: active === item.id ? '#fff' : 'var(--ink)',
                  cursor: status === 'input' ? 'pointer' : 'default',
                  fontSize: '1.5rem',
                }}
                disabled={status !== 'input'}
              >
                {item.emoji}
              </button>
            ))}
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-2)' }}>
            {status === 'idle' && 'Click "Start" to begin.'}
            {status === 'showing' && 'Watch the sequence...'}
            {status === 'input' && `Repeat the sequence (${userSeq.length}/${sequence.length})`}
            {status === 'correct' && 'Correct! Next level...'}
            {status === 'wrong' && 'Wrong! Game over.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 24 }}>
          {status === 'idle' || status === 'wrong' ? (
            <button className="btn btn-primary" onClick={startGame}>
              {status === 'wrong' ? 'Try again' : 'Start'}
            </button>
          ) : null}
          {status === 'wrong' && (
            <button className="btn btn-ghost" onClick={reset}>Reset</button>
          )}
        </div>

        <div className="card">
          <h3>How this connects to your brain and AI</h3>
          <p style={{ fontSize: '0.9rem' }}>
            Your hippocampus stores sequences of events. When you repeat a pattern, the connections between
            neurons get stronger. AI does the same: it stores patterns from training examples and gets better
            at recognizing them. Both need repetition to remember.
          </p>
        </div>
      </div>
    </div>
  );
}