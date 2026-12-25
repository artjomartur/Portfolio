import { useState } from 'react';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#top" className="brand-logo">
          <span className="brand-mark">N</span>
          <span>Nouva</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#benefits">Benefits</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="nav-actions">
          <a href="#pricing" className="btn btn-outline">
            Sign In
          </a>
          <a href="#pricing" className="btn btn-primary">
            Try Nouva
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      <div className={`mobile-drawer ${open ? 'open' : ''}`}>
        <a href="#benefits" onClick={() => setOpen(false)}>
          Benefits
        </a>
        <a href="#features" onClick={() => setOpen(false)}>
          Features
        </a>
        <a href="#pricing" onClick={() => setOpen(false)}>
          Pricing
        </a>
        <a href="#faq" onClick={() => setOpen(false)}>
          FAQ
        </a>
        <a href="#pricing" className="btn btn-primary" onClick={() => setOpen(false)}>
          Try Nouva
        </a>
      </div>
    </header>
  );
}
