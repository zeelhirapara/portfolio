import { useEffect, useRef, useState } from 'react';

const ROLES = ['React', 'Firebase', 'TypeScript', 'AI/ML'];

export default function Navbar() {
  const navRef = useRef(null);
  const [roleIdx, setRoleIdx] = useState(0);

  // Animate nav in on mount
  useEffect(() => {
    const el = navRef.current;
    setTimeout(() => {
      el.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.32,1), transform 0.8s cubic-bezier(0.16,1,0.32,1)';
      el.style.opacity = '1';
      el.style.transform = 'none';
    }, 100);
  }, []);

  // Role cycling (matches hero subtitle)
  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx(i => (i + 1) % ROLES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <nav
      ref={navRef}
      className="nav"
      style={{ opacity: 0, transform: 'translateY(-30px)' }}
    >
      <a href="#top" className="nav-logo font-display">
        jeel<span>.</span>
      </a>

      <div className="nav-links font-mono">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#work">Work</a>
        <a href="#services">Services</a>
      </div>

      <a href="#contact" className="nav-badge">
        <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
        Available for work
      </a>
    </nav>
  );
}
