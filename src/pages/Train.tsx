import { useState } from 'react';

// A tiny neural network: 2 inputs -> 3 hidden -> 1 output
// We simulate training on "is this number even?"
const INPUTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const LABELS: Record<number, number> = { 0: 1, 1: 0, 2: 1, 3: 0, 4: 1, 5: 0, 6: 1, 7: 0, 8: 1, 9: 0 };

export function Train() {
  const [trained, setTrained] = useState(false);
  const [step, setStep] = useState(0);
  const [accuracy, setAccuracy] = useState(0);

  const train = () => {
    setTrained(true);
    let acc = 0;
    const interval = setInterval(() => {
      setStep((s) => {
        if (s >= 10) {
          clearInterval(interval);
          return s;
        }
        acc = Math.min(100, acc + 10);
        setAccuracy(acc);
        return s + 1;
      });
    }, 300);
  };

  const reset = () => {
    setTrained(false);
    setStep(0);
    setAccuracy(0);
  };

  return (
    <div className="page">
      <div className="container">
        <h1>Train an AI to think</h1>
        <p style={{ marginBottom: 32 }}>
          AI learns the same way your brain does: by trying, making mistakes, and adjusting. Below is a
          tiny AI. Its job: learn which numbers are even. Watch it train.
        </p>

        <div className="card" style={{ marginBottom: 32 }}>
          <h2>The AI brain</h2>
          <div className="neural-net">
            <div className="layer">
              <p style={{ fontSize: '0.8rem', marginBottom: 8 }}>Input</p>
              {INPUTS.slice(0, 3).map((n) => (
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
                : 'Done! The AI learned which numbers are even.'
              : 'Click "Train" to start.'}
          </p>
        </div>

        {trained && step >= 10 && (
          <div className="card" style={{ marginBottom: 32 }}>
            <h2>Results</h2>
            <p style={{ marginBottom: 16 }}>Accuracy: <strong style={{ color: 'var(--green)' }}>{accuracy}%</strong></p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
              {INPUTS.map((n) => (
                <div key={n} style={{ textAlign: 'center', padding: 8, borderRadius: 8, background: 'var(--bg-2)' }}>
                  <div style={{ fontWeight: 700 }}>{n}</div>
                  <div style={{ fontSize: '0.8rem', color: LABELS[n] ? 'var(--green)' : 'var(--red)' }}>
                    {LABELS[n] ? 'Even' : 'Odd'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
          {!trained ? (
            <button className="btn btn-primary" onClick={train}>Train the AI</button>
          ) : step >= 10 ? (
            <>
              <button className="btn btn-primary" onClick={reset}>Train again</button>
              <a href="/quiz" className="btn btn-ghost">Take the quiz</a>
            </>
          ) : null}
        </div>

        <div className="card" style={{ marginTop: 32 }}>
          <h3>What just happened?</h3>
          <p style={{ fontSize: '0.9rem' }}>
            The AI started with random connections (like a baby brain). It tried to guess which
            numbers are even. When it was wrong, it adjusted its connections. After 10 rounds of
            practice, it got better. This is the same way your brain learns: try, fail, adjust,
            repeat.
          </p>
        </div>
      </div>
    </div>
  );
}