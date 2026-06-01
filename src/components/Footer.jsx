export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>© 2026 Jeel Hirapara — Crafted with care.</div>
        <div className="footer-version font-mono">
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
          v1.0 · Portfolio / 2026
        </div>
      </div>
    </footer>
  );
}
