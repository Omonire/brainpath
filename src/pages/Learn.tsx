import { useState } from 'react';
import { Link } from 'react-router-dom';

const BRAIN_PARTS = [
  { id: 'hippocampus', name: 'Hippocampus', emoji: '🧠', desc: 'This part helps you make new memories. When you learn something, it stores it here first.', fun: 'It is shaped like a seahorse!' },
  { id: 'prefrontal', name: 'Prefrontal cortex', emoji: '🎯', desc: 'This part helps you focus, plan, and make decisions. It is the last part of the brain to grow up.', fun: 'It is right behind your forehead.' },
  { id: 'amygdala', name: 'Amygdala', emoji: '⚡', desc: 'This part handles emotions like fear and excitement. It helps you remember things that matter to you.', fun: 'It is shaped like an almond.' },
  { id: 'cerebellum', name: 'Cerebellum', emoji: '🔄', desc: 'This part helps you move and balance. It also helps you learn physical skills like riding a bike.', fun: 'It has more neurons than the rest of your brain combined.' },
  { id: 'neurons', name: 'Neurons', emoji: '✨', desc: 'These are the tiny cells that send signals. You have about 86 billion of them. They connect to form pathways.', fun: 'Each neuron can connect to 10,000 others.' },
  { id: 'corpus', name: 'Corpus callosum', emoji: '🌉', desc: 'This thick band connects the left and right sides of your brain. It lets them share information.', fun: 'It contains about 200 million nerve fibers.' },
  { id: 'thalamus', name: 'Thalamus', emoji: '📡', desc: 'This part acts like a relay station. It sends sensory information to the right parts of the brain.', fun: 'It processes almost all your senses except smell.' },
  { id: 'occipital', name: 'Occipital lobe', emoji: '👁️', desc: 'This part processes what you see. It turns light into images in your mind.', fun: 'It is at the very back of your brain.' },
];

export function Learn() {
  const [selected, setSelected] = useState<string | null>(null);
  const part = BRAIN_PARTS.find((p) => p.id === selected);

  return (
    <div className="page">
      <div className="container">
        <div className="page-intro"><span className="eyebrow">EXPLORE THE SCIENCE</span><h1>How your brain learns</h1></div>
        <p style={{ marginBottom: 32 }}>Your brain is made of tiny cells called neurons. When you learn, these cells connect to each other. The more you practice, the stronger the connections get. This is called <strong>neuroplasticity</strong> — your brain can change and grow at any age.</p>
        <h2>Choose a brain part to explore</h2>
        <div className="grid-3 brain-grid" style={{ marginBottom: 32 }}>
          {BRAIN_PARTS.map((p) => (
            <button key={p.id} className={`card brain-part ${selected === p.id ? 'brain-part-selected' : ''}`} style={{ textAlign: 'left' }} onClick={() => setSelected(p.id)} aria-pressed={selected === p.id}>
              <div className="brain-part-top"><span className="brain-part-emoji">{p.emoji}</span><span className="brain-part-plus">{selected === p.id ? '✓' : '+'}</span></div>
              <h3>{p.name}</h3><p style={{ fontSize: '0.9rem' }}>{p.desc.slice(0, 66)}…</p>
            </button>
          ))}
        </div>
        {part && <div className="card selected-part-panel" aria-live="polite">
          <div className="selected-part-title"><span>{part.emoji}</span><div><span className="eyebrow">SELECTED BRAIN PART</span><h2>{part.name}</h2></div></div>
          <p style={{ marginBottom: 12 }}>{part.desc}</p><p className="fun-fact">Fun fact: {part.fun}</p>
        </div>}
        <div className="card learning-steps" style={{ marginBottom: 32 }}>
          <h2>How learning works (in 4 steps)</h2>
          <div className="grid-2" style={{ marginTop: 16 }}>
            {[
              { n: '1', title: 'You try something', body: 'You attempt a problem or skill. Your brain sends signals through neurons.' },
              { n: '2', title: 'You make mistakes', body: 'Mistakes give your brain feedback. Corrective practice helps refine the connections.' },
              { n: '3', title: 'You practice', body: 'Repeating the skill helps the connection become stronger and more efficient.' },
              { n: '4', title: 'You remember', body: 'With practice and rest, the skill can become easier to recall and use.' },
            ].map((s) => <div key={s.n} className="step-row"><span className="step-number">{s.n}</span><div><h3>{s.title}</h3><p style={{ fontSize: '0.9rem' }}>{s.body}</p></div></div>)}
          </div>
        </div>
        <div className="page-actions"><Link to="/train" className="btn btn-primary">Next: Train an AI ↗</Link><Link to="/memory" className="btn btn-ghost">Try the memory game</Link></div>
      </div>
    </div>
  );
}