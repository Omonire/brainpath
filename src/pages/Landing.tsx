import { useState } from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
  { icon: '🧠', title: 'Explore the brain', body: 'Discover the parts that help you focus, remember and learn.', to: '/learn', action: 'Explore' },
  { icon: '⚡', title: 'Train a tiny AI', body: 'Watch a simple model learn patterns, then teach it yourself.', to: '/train', action: 'Start training' },
  { icon: '🧩', title: 'Test your memory', body: 'Repeat an evolving sequence and see how far you can go.', to: '/memory', action: 'Play memory' },
  { icon: '✦', title: 'Challenge yourself', body: 'Check what you know with short, focused quizzes.', to: '/quiz', action: 'Take a quiz' },
];

export function Landing() {
  const [activeNode, setActiveNode] = useState(2);
  const [pulse, setPulse] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  const stimulate = () => {
    setActiveNode((node) => (node + 1) % 6);
    setPulse(true);
    window.setTimeout(() => setPulse(false), 650);
  };

  return (
    <div className="landing">
      <section className="hero3d">
        <div className="hero-glow" />
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A hands-on journey into NeuroAI</span>
          <h1>Your brain is built to <em>learn.</em><br />See it in action.</h1>
          <p>Explore how your brain builds connections, discover how AI learns patterns, and experiment with both through playful interactive experiences.</p>
          <div className="hero-actions">
            <Link to="/learn" className="btn btn-primary">Explore the brain <span aria-hidden="true">↗</span></Link>
            <Link to="/train" className="btn btn-glass">Try the AI lab</Link>
          </div>
          <div className="hero-proof"><span className="proof-line" /> Learn by exploring, experimenting and playing.</div>
        </div>

        <div className="brain-stage" aria-label="Interactive 3D-style neural network illustration">
          <div className="stage-orbit orbit-one" />
          <div className="stage-orbit orbit-two" />
          <div className="stage-orbit orbit-three" />
          <div className={`brain-core ${pulse ? 'brain-pulse' : ''}`}>
            <div className="brain-fold fold-a" /><div className="brain-fold fold-b" />
            <div className="brain-fold fold-c" /><div className="brain-fold fold-d" />
            <div className="brain-center">B<span>·</span></div>
          </div>
          {Array.from({ length: 6 }, (_, i) => (
            <button
              key={i}
              className={`neural-node node-${i} ${activeNode === i ? 'node-active' : ''}`}
              onClick={() => { setActiveNode(i); stimulate(); }}
              aria-label={`Activate neural node ${i + 1}`}
              title="Activate this neural node"
            ><span /></button>
          ))}
          <div className="float-label label-top"><span className="label-pulse" /> NEURAL ACTIVITY</div>
          <div className="float-label label-bottom">86B <small>neurons, approximately</small></div>
          <button className="stimulate-button" onClick={stimulate}>⚡ Stimulate a connection</button>
        </div>
        <div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="landing-section explore-section">
        <div className="section-heading">
          <span className="eyebrow">THE BRAINPATH EXPERIENCE</span>
          <h2>Understand it by <em>doing it.</em></h2>
          <p>Four small experiences. One big idea: learning gets easier when you can see how it works.</p>
        </div>
        <div className="feature-grid">
          {FEATURES.map((feature, index) => (
            <button
              type="button"
              key={feature.title}
              className={`feature-card ${activeFeature === index ? 'feature-active' : ''}`}
              onMouseEnter={() => setActiveFeature(index)}
              onFocus={() => setActiveFeature(index)}
              onClick={() => setActiveFeature(index)}
            >
              <span className="feature-icon">{feature.icon}</span>
              <span className="feature-index">0{index + 1}</span>
              <strong>{feature.title}</strong>
              <span className="feature-body">{feature.body}</span>
              <Link to={feature.to} className="feature-link" onClick={(event) => event.stopPropagation()}>{feature.action} <span>↗</span></Link>
            </button>
          ))}
        </div>
      </section>

      <section className="interactive-strip">
        <div>
          <span className="eyebrow">A QUICK EXPERIMENT</span>
          <h2>Learning is a series of <em>connections.</em></h2>
          <p>Tap the button to send a signal through the network. Each pulse lights up a different node — a tiny visual metaphor for connected ideas.</p>
          <button className="btn btn-primary" onClick={stimulate}>Send a signal <span>↗</span></button>
        </div>
        <div className="mini-network" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => <span key={i} className={`mini-node mini-${i} ${pulse || activeNode === i % 6 ? 'mini-lit' : ''}`} />)}
          <div className="mini-network-caption">SIGNAL {pulse ? 'TRAVELLING…' : 'READY'}</div>
        </div>
      </section>

      <section className="landing-cta">
        <span className="eyebrow">YOUR NEXT DISCOVERY STARTS HERE</span>
        <h2>Curiosity makes<br /><em>strong connections.</em></h2>
        <p>Pick a path and start experimenting. No setup required.</p>
        <Link to="/learn" className="btn btn-primary">Start exploring <span>↗</span></Link>
      </section>
      <footer className="landing-footer"><span>BrainPath</span><span>Explore. Experiment. Learn.</span></footer>
    </div>
  );
}