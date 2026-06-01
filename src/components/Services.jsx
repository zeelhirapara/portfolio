import { useEffect, useRef } from 'react';
import { Zap, Cloud, Check } from 'lucide-react';

const SERVICES = [
  {
    Icon: Zap,
    num: '/01',
    title: 'Modern Frontend Web Apps',
    desc: 'Blazing-fast, responsive interfaces in React — pixel-perfect, accessible, animated.',
    items: ['Component architecture', 'Performance tuned', 'Responsive across devices', 'Tailwind / Motion polish'],
  },
  {
    Icon: Cloud,
    num: '/02',
    title: 'Serverless Backend Integration',
    desc: 'Robust, real-time architectures with the Firebase ecosystem — auth, data, hosting.',
    items: ['Firestore data modeling', 'Auth & role rules', 'CI/CD via GitHub Actions', 'Secure hosting'],
  },
];

export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={ref} className="section">
      <div className="section-label reveal font-mono">
        <span className="num">04</span>
        <span className="line" />
        Services
      </div>

      <div className="reveal" style={{ transitionDelay: '0.05s' }}>
        <h2 className="services-headline font-display">
          How I can <span className="italic">help</span> you ship.
        </h2>
      </div>

      <div className="services-grid">
        {SERVICES.map(({ Icon, num, title, desc, items }, i) => (
          <div
            key={title}
            className="reveal"
            style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
          >
            <div className="service-card">
              <div className="service-header">
                <Icon size={28} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span className="service-num font-mono">{num}</span>
              </div>
              <h3 className="service-title font-display">{title}</h3>
              <p className="service-desc">{desc}</p>
              <ul className="service-list">
                {items.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
