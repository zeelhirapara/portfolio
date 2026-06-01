import { useEffect, useRef } from 'react';
import { Shield, Receipt, HardDrive, PanelsTopLeft } from 'lucide-react';

const FEATURES = [
  { Icon: Shield, title: 'Admin System', desc: 'Role-based permissions & user approvals' },
  { Icon: Receipt, title: 'Billing Engine', desc: 'Real-time totals & automated reports' },
  { Icon: HardDrive, title: 'Data Reliability', desc: 'Import/export, backups & restore' },
  { Icon: PanelsTopLeft, title: 'Modern UI', desc: 'Dark mode, blur modals, compact layouts' },
];

const BAR_HEIGHTS = [60, 80, 45, 90, 70, 100, 55];

export default function Work() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" ref={ref} className="section">
      <div className="section-label reveal font-mono">
        <span className="num">03</span>
        <span className="line" />
        Featured Work
      </div>

      <div className="reveal" style={{ transitionDelay: '0.05s' }}>
        <div className="work-header">
          <h2 className="work-headline font-display">
            Selected <span className="italic">project</span>.
          </h2>
          <span className="font-mono" style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
            01 / 01
          </span>
        </div>
      </div>

      <div className="reveal" style={{ transitionDelay: '0.12s' }}>
        <div className="work-card">
          <div className="work-card-grid">
            {/* Code Preview */}
            <div className="work-preview">
              <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.6 }} />
              <div className="work-preview-inner">
                {/* Browser bar */}
                <div className="work-preview-bar">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                  <span className="url-label font-mono">shop-pg-management.app</span>
                </div>

                {/* Code snippet */}
                <div className="work-code">
                  <div><span className="cm">// auth.ts</span></div>
                  <div>
                    <span className="kw">const</span>{' '}
                    <span style={{ color: 'var(--foreground)' }}>approveUser</span>{' '}
                    = <span className="kw">async</span> (uid) =&gt; {'{'}
                  </div>
                  <div className="ind">
                    <span className="kw">await</span> db.collection(
                    <span className="str">&apos;users&apos;</span>)
                  </div>
                  <div className="ind2">
                    .doc(uid).update({'{'} role: <span className="str">&apos;staff&apos;</span> {'}'});
                  </div>
                  <div>{'}'}</div>

                  {/* Revenue widget */}
                  <div className="revenue-card">
                    <div className="revenue-top">
                      <span>Today&apos;s revenue</span>
                      <span className="up">↑ 24%</span>
                    </div>
                    <div className="revenue-amount font-display">₹ 42,180</div>
                    <div className="bar-chart">
                      {BAR_HEIGHTS.map((h, i) => (
                        <div
                          key={i}
                          className="bar"
                          style={{
                            height: `${h}%`,
                            animationDelay: `${i * 0.1}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info panel */}
            <div className="work-info">
              <div className="live-badge font-mono">
                <span className="dot pulse-dot" />
                LIVE · IN PRODUCTION
              </div>

              <h3 className="work-title font-display">
                Shop &amp; PG Management System
              </h3>

              <p className="work-desc">
                Actively maintained, production-grade app built with React + TypeScript.
                Deployed via Firebase Hosting with continuous integration through GitHub Actions.
              </p>

              <div className="tags">
                {['React', 'TypeScript', 'Firebase', 'GH Actions'].map((t) => (
                  <span key={t} className="tag font-mono">{t}</span>
                ))}
              </div>

              <div className="work-features">
                {FEATURES.map(({ Icon, title, desc }) => (
                  <div key={title} className="feature-card">
                    <Icon size={16} className="feature-icon" aria-hidden="true" />
                    <div className="feature-title">{title}</div>
                    <div className="feature-desc">{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
