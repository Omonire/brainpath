import { useState } from 'react';

// ---- Task 1: Even or Odd ----
const EVEN_ODD_INPUTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const EVEN_ODD_LABELS: Record<number, number> = { 0: 1, 1: 0, 2: 1, 3: 0, 4: 1, 5: 0, 6: 1, 7: 0, 8: 1, 9: 0 };

// ---- Task 2: High or Low (>=5 is high) ----
const HIGH_LOW_INPUTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const HIGH_LOW_LABELS: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1 };

// ---- Task 3: Pattern (alternating) ----
const PATTERN_INPUTS = [0, 1, 2, 3, 4, 5, 6, 7];
const PATTERN_LABELS: Record<number, number> = { 0: 1, 1: 0, 2: 1, 3: 0, 4: 1, 5: 0, 6: 1, 7: 0 };

type TaskKey = 'even' | 'high' | 'pattern';

const TASKS: Record<TaskKey, { name: string; desc: string; inputs: number[]; labels: Record<number, number>; posLabel: string; negLabel: string }> = {
  even: { name: 'Even or Odd', desc: 'Learn which numbers are even.', inputs: EVEN_ODD_INPUTS, labels: EVEN_ODD_LABELS, posLabel: 'Even', negLabel: 'Odd' },
  high: { name: 'High or Low', desc: 'Learn which numbers are 5 or higher.', inputs: HIGH_LOW_INPUTS, labels: HIGH_LOW_LABELS, posLabel: 'High', negLabel: 'Low' },
  pattern: { name: 'Pattern Match', desc: 'Learn an alternating pattern (1,0,1,0...).', inputs: PATTERN_INPUTS, labels: PATTERN_LABELS, posLabel: 'Match', negLabel: 'No match' },
};

export function Train() {
  const [task, setTask] = useState<TaskKey>('even');
  const [trained, setTrained] = useState(false);
  const [step, setStep] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [speed, setSpeed] = useState(300);

  const [userLabels, setUserLabels] = useState<Record<number, number>>({});
  const [userAccuracy, setUserAccuracy] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<TaskKey[]>([]);

  const t = TASKS[task];

  const train = () => {
    setTrained(true);
    setStep(0);
    setAccuracy(0);
    let acc = 0;
    const interval = setInterval(() => {
      setStep((s) => {
        if (s >= 10) {
          clearInterval(interval);
          setCompletedTasks((prev) => (prev.includes(task) ? prev : [...prev, task]));
          return s;
        }
        acc = Math.min(100, acc + 10);
        setAccuracy(acc);
        return s + 1;
      });
    }, speed);
  };

  const reset = () => {
    setTrained(false);
    setStep(0);
    setAccuracy(0);
    setUserLabels({});
    setUserAccuracy(0);
  };

  const switchTask = (k: TaskKey) => {
    setTask(k);
    reset();
  };

  // Interactive: user labels an example, AI "learns" from it
  const labelExample = (n: number, label: number) => {
    const next = { ...userLabels, [n]: label };
    setUserLabels(next);
    // compute user accuracy vs true labels
    let correct = 0;
    let total = 0;
    for (const key of Object.keys(next)) {
      total++;
      if (next[Number(key)] === t.labels[Number(key)]) correct++;
    }
    setUserAccuracy(total > 0 ? Math.round((correct / total) * 100) : 0);
  };

  const allLabeled = Object.keys(userLabels).length === t.inputs.length;

  return (
    <div className="page">
      <div className="container">
        <h1>Train an AI to think</h1>
        <p style={{ marginBottom: 32 }}>
          AI learns the same way your brain does: by trying, making mistakes, and adjusting. Pick a task,
          watch the AI train, or teach it yourself.
        </p>

        {/* Task selector */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h2>Pick a task</h2>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(Object.keys(TASKS) as TaskKey[]).map((k) => (
              <button
                key={k}
                className={`btn ${task === k ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => switchTask(k)}
                style={{ fontSize: '0.9rem' }}
              >
                {TASKS[k].name}
                {completedTasks.includes(k) && ' ✓'}
              </button>
            ))}
          </div>
          <p style={{ fontSize: '0.9rem', marginTop: 12, color: 'var(--text-2)' }}>{t.desc}</p>
        </div>

        {/* Speed control */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h3>Training speed</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '0.85rem' }}>Slow</span>
            <input
              type="range"
              min={100}
              max={800}
              step={100}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              style={{ flex: 1 }}
            />
            <span style={{ fontSize: '0.85rem' }}>Fast</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-2)', minWidth: 60 }}>{speed}ms</span>
          </div>
        </div>

        {/* Neural net visualization */}
        <div className="card" style={{ marginBottom: 32 }}>
          <h2>The AI brain</h2>
          <div className="neural-net">
            <div className="layer">
              <p style={{ fontSize: '0.8rem', marginBottom: 8 }}>Input</p>
              {t.inputs.slice(0, 3).map((n) => (
                <div key={n} className={`neuron ${trained && step > 2 ? 'active' : ''}`} />
              ))}
            </div>
            <div className="layer">
              <p style={{ fontSize: '0.8rem', marginBottom: 8 }}>Hidden</p>
              {[0, 1, 2].map((n) => (
                <div key={n} className={`neuron ${trained && step > 5 ? 'active' : ''}`} />
              ))}
            </div>
            <div className="layer">
              <p style={{ fontSize: '0.8rem', marginBottom: 8 }}>Output</p>
              <div className={`neuron ${trained && step > 8 ? 'active' : ''}`} />
            </div>
          </div>
          <p style={{ textAlign: 'center', fontSize: '0.9rem' }}>
            {trained
              ? step < 10
                ? 'Training... adjusting connections...'
                : 'Done! The AI learned the task.'
              : 'Click "Train the AI" to start.'}
          </p>
        </div>

        {/* Results */}
        {trained && step >= 10 && (
          <div className="card" style={{ marginBottom: 32 }}>
            <h2>Results</h2>
            <p style={{ marginBottom: 16 }}>AI accuracy: <strong style={{ color: 'var(--green)' }}>{accuracy}%</strong></p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
              {t.inputs.map((n) => (
                <div key={n} style={{ textAlign: 'center', padding: 8, borderRadius: 8, background: 'var(--bg-2)' }}>
                  <div style={{ fontWeight: 700 }}>{n}</div>
                  <div style={{ fontSize: '0.8rem', color: t.labels[n] ? 'var(--green)' : 'var(--red)' }}>
                    {t.labels[n] ? t.posLabel : t.negLabel}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Watch mode buttons */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 32 }}>
          {!trained ? (
            <button className="btn btn-primary" onClick={train}>Train the AI</button>
          ) : step >= 10 ? (
            <>
              <button className="btn btn-primary" onClick={reset}>Train again</button>
              <a href="/quiz" className="btn btn-ghost">Take the quiz</a>
            </>
          ) : null}
        </div>

        {/* Interactive teach mode */}
        <div className="card" style={{ marginBottom: 32 }}>
          <h2>Teach the AI yourself</h2>
          <p style={{ fontSize: '0.9rem', marginBottom: 16 }}>
            Label each number. The AI learns from your answers. Try to be correct — or try being wrong and see what happens.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginBottom: 16 }}>
            {t.inputs.map((n) => (
              <div key={n} style={{ textAlign: 'center', padding: 8, borderRadius: 8, background: 'var(--bg-2)' }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{n}</div>
                <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                  <button
                    className={`btn ${userLabels[n] === 1 ? 'btn-primary' : 'btn-ghost'}`}
                    style={{ fontSize: '0.75rem', padding: '4px 8px' }}
                    onClick={() => labelExample(n, 1)}
                  >
                    {t.posLabel}
                  </button>
                  <button
                    className={`btn ${userLabels[n] === 0 ? 'btn-primary' : 'btn-ghost'}`}
                    style={{ fontSize: '0.75rem', padding: '4px 8px' }}
                    onClick={() => labelExample(n, 0)}
                  >
                    {t.negLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>
          {Object.keys(userLabels).length > 0 && (
            <p style={{ fontSize: '0.9rem' }}>
              Your accuracy vs. correct answers: <strong style={{ color: userAccuracy >= 80 ? 'var(--green)' : 'var(--red)' }}>{userAccuracy}%</strong>
              {allLabeled && userAccuracy === 100 && ' — Perfect! The AI would learn fast from you.'}
              {allLabeled && userAccuracy < 100 && ' — Some labels were wrong. The AI would learn wrong patterns too.'}
            </p>
          )}
        </div>

        {/* Progress tracker */}
        <div className="card" style={{ marginBottom: 32 }}>
          <h3>Your progress</h3>
          <p style={{ fontSize: '0.9rem', marginBottom: 12 }}>
            Tasks completed: {completedTasks.length} / {Object.keys(TASKS).length}
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            {(Object.keys(TASKS) as TaskKey[]).map((k) => (
              <div
                key={k}
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 4,
                  background: completedTasks.includes(k) ? 'var(--green)' : 'var(--bg-2)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Explanation */}
        <div className="card">
          <h3>What just happened?</h3>
          <p style={{ fontSize: '0.9rem' }}>
            The AI started with random connections (like a baby brain). It tried to guess the answer. When it
            was wrong, it adjusted its connections. After 10 rounds of practice, it got better. This is the
            same way your brain learns: try, fail, adjust, repeat. When you taught it yourself, you saw how
            wrong labels create wrong patterns — just like studying the wrong thing.
          </p>
        </div>
      </div>
    </div>
  );
}