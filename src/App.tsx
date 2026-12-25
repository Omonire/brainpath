import { Route, Routes } from 'react-router-dom';
import { Nav } from './components/Nav';
import { Landing } from './pages/Landing';
import { Learn } from './pages/Learn';
import { Train } from './pages/Train';
import { Quiz } from './pages/Quiz';
import { Memory } from './pages/Memory';
import { Result } from './pages/Result';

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
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <AnimatedRoutes />
    </>
  );
}