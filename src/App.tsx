import { Route, Routes, Link, useLocation } from 'react-router-dom';
import { Nav } from './components/Nav';
import { Landing } from './pages/Landing';
import { Learn } from './pages/Learn';
import { Train } from './pages/Train';
import { Quiz } from './pages/Quiz';
import { Memory } from './pages/Memory';
import { Result } from './pages/Result';

function NotFound() {
  return (
    <section className="page not-found">
      <div className="container">
        <span className="eyebrow">PAGE NOT FOUND</span>
        <h1>Looks like this path wandered off.</h1>
        <p>The page may have moved, or the link may be outdated.</p>
        <Link to="/" className="btn btn-primary">Back to BrainPath ↗</Link>
      </div>
    </section>
  );
}

function AnimatedRoutes() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/train" element={<Train />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/memory" element={<Memory />} />
        <Route path="/result" element={<Result />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}

function SiteFooter() {
  const location = useLocation();
  if (location.pathname === '/') return null;

  return (
    <footer className="site-footer">
      <Link to="/" className="footer-brand">BrainPath</Link>
      <span>Explore. Experiment. Learn.</span>
      <Link to="/learn">Keep discovering ↗</Link>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <AnimatedRoutes />
      <SiteFooter />
    </>
  );
}