// Decorative pieces of the rustic design: greenery, twine and kraft tags.
// Leaf and wood tones are fixed (they are the design's identity); text and
// highlights still come from the theme variables.

const LEAF = '#6f7f52';
const LEAF_LIGHT = '#94a273';
const STEM = '#5b4a35';

// Eucalyptus-like sprig drawn along a curved stem. `flip` mirrors it.
export function LeafSprig({ className = '', flip = false }) {
  const leaves = [
    [18, 52, -35],
    [30, 40, 30],
    [44, 34, -40],
    [58, 26, 25],
    [72, 22, -30],
    [86, 16, 20],
    [100, 14, -20],
  ];
  return (
    <svg
      viewBox="0 0 120 70"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M4 64 C 30 50, 60 26, 116 12" fill="none" stroke={STEM} strokeWidth="1.4" strokeLinecap="round" />
      {leaves.map(([x, y, r], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="9"
          ry="4.2"
          fill={i % 2 ? LEAF_LIGHT : LEAF}
          opacity="0.9"
          transform={`rotate(${r} ${x} ${y})`}
        />
      ))}
    </svg>
  );
}

// Small round-leaf branch hanging from the top corner of a card.
export function CornerGreenery({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 90 90"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M2 2 C 20 30, 40 50, 80 70" fill="none" stroke={STEM} strokeWidth="1.2" />
      <path d="M2 2 C 30 12, 50 20, 70 22" fill="none" stroke={STEM} strokeWidth="1" />
      {[
        [14, 20, 6],
        [26, 36, 7],
        [42, 50, 6.5],
        [60, 62, 6],
        [24, 9, 5.5],
        [42, 15, 6],
        [60, 20, 5],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? LEAF_LIGHT : LEAF} opacity="0.85" />
      ))}
    </svg>
  );
}

// Twine line with a bow-like knot and two sprigs: the design's section divider.
export function TwineDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-10 ${className}`} aria-hidden="true">
      <LeafSprig className="w-16 h-10" flip />
      <svg viewBox="0 0 120 20" className="w-28 h-5">
        <path
          d="M0 10 Q 15 4, 30 10 T 60 10 T 90 10 T 120 10"
          fill="none"
          stroke="#a8875e"
          strokeWidth="1.6"
          strokeDasharray="5 2"
        />
        <circle cx="60" cy="10" r="3.2" fill="var(--accent)" />
      </svg>
      <LeafSprig className="w-16 h-10" />
    </div>
  );
}

// Kraft gift tag with a punched hole: the rustic replacement for a badge.
export function KraftTag({ children }) {
  if (!children) return null;
  return (
    <span className="rustic-tag inline-flex items-center gap-2 pl-3 pr-5 py-1.5 text-[11px] uppercase tracking-[0.25em] text-[#4a3826]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#f3e9d8] border border-[#8b6b47]" />
      {children}
    </span>
  );
}

// Handwritten section heading with a script subtitle over a twine line.
export function RusticHeading({ label, title, light = false }) {
  if (!label && !title) return null;
  return (
    <div className="text-center mb-12">
      {label && (
        <p className={`rustic-hand text-2xl md:text-3xl tracking-[0.2em] ${light ? 'text-[#e9dcc4]' : 'text-accent'}`}>
          {label}
        </p>
      )}
      {title && (
        <h2
          className={`text-4xl md:text-5xl font-serif leading-tight mt-2 ${light ? 'text-[#fbf5ea]' : 'text-ink'}`}
        >
          {title}
        </h2>
      )}
      <TwineDivider className="!my-6" />
    </div>
  );
}
