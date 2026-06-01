import { useEffect, useRef } from 'react';
import { CodeXml, Database, Cpu } from 'lucide-react';

const SKILLS = [
  {
    Icon: CodeXml,
    title: 'Frontend',
    items: ['React', 'JavaScript', 'HTML5', 'TypeScript'],
  },
  {
    Icon: Database,
    title: 'Backend & Cloud',
    items: ['Firebase Auth', 'Firestore', 'Firebase Hosting'],
  },
  {
    Icon: Cpu,
    title: 'Foundations',
    items: ['Python', 'C++', 'C'],
  },
];

export default function Skills() {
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
    <section id="skills" ref={ref} className="section">
      <div className="section-label reveal font-mono">
        <span className="num">02</span>
        <span className="line" />
        Toolkit
      </div>

      <div className="reveal" style={{ transitionDelay: '0.05s' }}>
        <h2 className="skills-headline font-display">
          The stack I <span className="italic">ship</span> with.
        </h2>
      </div>

      <div className="skills-grid">
        {SKILLS.map(({ Icon, title, items }, i) => (
          <div
            key={title}
            className="reveal"
            style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
          >
            <div className="skill-card">
              <div className="skill-card-glow" />
              <Icon size={24} className="skill-icon" aria-hidden="true" />
              <h3 className="skill-title font-display">{title}</h3>
              <ul className="skill-list font-mono">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
