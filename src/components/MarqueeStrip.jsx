const WORDS = ['FRONTEND', 'FIREBASE', 'REACT', 'AI / ML', 'TYPESCRIPT', 'FREELANCE'];

function MarqueeGroup({ suffix = '' }) {
  return (
    <div className="marquee-group font-display">
      {WORDS.map((w) => (
        <span key={w + suffix} style={{ display: 'inline-flex', alignItems: 'center', gap: '48px' }}>
          {w}
          <span style={{ color: 'var(--accent)' }}>✦</span>
        </span>
      ))}
    </div>
  );
}

export default function MarqueeStrip() {
  return (
    <div className="marquee-strip">
      <div className="marquee-inner marquee">
        <MarqueeGroup suffix="a" />
        {/* Duplicate for seamless loop */}
        <MarqueeGroup suffix="b" />
      </div>
    </div>
  );
}
