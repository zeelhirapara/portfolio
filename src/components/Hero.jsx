import { useEffect, useRef, useState } from 'react';
import ParticleCanvas from './ParticleCanvas';
import { Sparkles, ArrowUpRight } from 'lucide-react';

const ROLES = ['React', 'Firebase', 'TypeScript', 'AI/ML'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleVisible, setRoleVisible] = useState(true);
  const wrapRef = useRef(null);

  // Staggered entrance animations
  useEffect(() => {
    const items = wrapRef.current?.querySelectorAll('[data-anim]') || [];
    items.forEach((el, i) => {
      setTimeout(() => {
        el.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.32,1), transform 0.8s cubic-bezier(0.16,1,0.32,1)';
        el.style.opacity = '1';
        el.style.transform = 'none';
      }, 300 + i * 150);
    });
  }, []);

  // Role text cycling
  useEffect(() => {
    const id = setInterval(() => {
      setRoleVisible(false);
      setTimeout(() => {
        setRoleIdx(i => (i + 1) % ROLES.length);
        setRoleVisible(true);
      }, 300);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="hero">
      {/* Grid background */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0 }} />

      {/* Particle canvas */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <ParticleCanvas />
      </div>

      {/* Glow orb */}
      <div className="hero-glow" />

      <div ref={wrapRef} className="hero-inner">
        {/* Left: text content */}
        <div>
          {/* Tag */}
          <div
            className="hero-tag font-mono"
            data-anim
            style={{ opacity: 0, transform: 'translateY(20px)', display: 'inline-flex' }}
          >
            <Sparkles size={12} aria-hidden="true" />
            Portfolio / 2026
          </div>

          {/* Title */}
          <h1 className="hero-title font-display">
            <span
              data-anim
              style={{ opacity: 0, transform: 'translateY(40px)', display: 'block' }}
            >
              Hi, I&apos;m
            </span>
            <span
              className="text-gradient"
              data-anim
              style={{ opacity: 0, transform: 'translateY(40px)', display: 'block' }}
            >
              Jeel Hirapara
            </span>
          </h1>

          {/* Subtitle with cycling role */}
          <p
            className="hero-subtitle font-mono"
            data-anim
            style={{ opacity: 0 }}
          >
            B.Tech CSE (AI/ML) · Freelancing in{' '}
            <span
              className="accent"
              style={{
                display: 'inline-block',
                transition: 'opacity 0.3s, transform 0.3s',
                opacity: roleVisible ? 1 : 0,
                transform: roleVisible ? 'translateY(0)' : 'translateY(8px)',
              }}
            >
              {ROLES[roleIdx]}
            </span>
          </p>

          {/* CTA Buttons */}
          <div
            className="hero-cta"
            data-anim
            style={{ opacity: 0, transform: 'translateY(20px)' }}
          >
            <a href="#contact" className="btn-primary">
              <span>Let&apos;s work together</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="#work" className="btn-secondary">
              View my work
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Profile photo */}
        <div
          className="hero-photo-wrap"
          data-anim
          style={{ opacity: 0, transform: 'scale(0.9)' }}
        >
          {/* Glow behind card */}
          <div className="hero-photo-glow" />

          {/* Photo card */}
          <div className="hero-photo-card float glow-ring">
            <img src="/profile.jpg" alt="Jeel Hirapara" loading="eager" />
            <div className="hero-photo-overlay" />
            <div className="hero-photo-status font-mono">
              <span className="status">
                <span
                  className="pulse-dot"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    display: 'inline-block',
                  }}
                />
                ONLINE
              </span>
              <span className="location">/ Vadodara, IN</span>
            </div>
          </div>

          {/* Floating badges */}
          <div className="badge-react font-mono">
            <span className="accent">&lt;</span>react<span className="accent">&nbsp;/&gt;</span>
          </div>
          <div className="badge-firebase font-mono">firebase.init()</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll font-mono">scroll ↓</div>
    </section>
  );
}
