import { useEffect, useRef } from 'react';

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );
    const items = ref.current?.querySelectorAll('.reveal') || [];
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="section">
      {/* Section label */}
      <div className="section-label reveal font-mono">
        <span className="num">01</span>
        <span className="line" />
        About
      </div>

      <div className="about-grid">
        {/* Headline */}
        <div className="reveal">
          <p className="about-headline font-display">
            A 3rd-semester{' '}
            <span className="accent">CSE (AI/ML)</span>{' '}
            student at Parul University, shipping production-grade web apps for real clients.
          </p>
        </div>

        {/* Body + stats */}
        <div className="reveal" style={{ transitionDelay: '0.1s' }}>
          <div className="about-body">
            <p>
              From a 12th Science foundation to clearing my 1st year of B.Tech
              CSE with an AI/ML focus, I&apos;ve poured the in-between hours into
              one obsession: building software people actually use.
            </p>
            <p>
              Today I freelance modern frontend and Firebase-powered backends for
              founders who care about speed, polish, and reliability.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-number font-display">
                3<sup style={{ fontSize: '0.75rem' }}>rd</sup>
              </div>
              <div className="stat-label font-mono">Semester</div>
            </div>
            <div className="stat-card">
              <div className="stat-number font-display">1</div>
              <div className="stat-label font-mono">Prod App Live</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
