import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/learn', label: 'Learn' },
  { to: '/train', label: 'Train' },
  { to: '/memory', label: 'Memory' },
  { to: '/quiz', label: 'Quiz' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="nav-brand" onClick={close}><span className="brand-mark">B</span> BrainPath</Link>
        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? 'active' : ''}>{link.label}</NavLink>)}
        </nav>
        <Link to="/quiz" className="nav-cta">Start exploring <span>↗</span></Link>
        <button className="mobile-menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? '✕' : '☰'}</button>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map((link) => <NavLink key={link.to} to={link.to} onClick={close} className={({ isActive }) => isActive ? 'active' : ''}>{link.label}<span>↗</span></NavLink>)}
      </nav>}
    </header>
  );
}