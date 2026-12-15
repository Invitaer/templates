// Presentational primitives shared by the designs. Colours come from the theme
// variables (see index.css), never from hardcoded palette values.

export function SectionLabel({ text, light = false }) {
  if (!text) return null;
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <div className="h-px w-8 bg-accent-40" />
      <p className={`uppercase tracking-[0.4em] text-[10px] font-light text-accent ${light ? 'opacity-80' : ''}`}>
        {text}
      </p>
      <div className="h-px w-8 bg-accent-40" />
    </div>
  );
}

export function SectionTitle({ children, light = false, center = true }) {
  if (!children) return null;
  return (
    <h2
      className={`text-4xl md:text-5xl font-serif leading-tight mb-12 ${center ? 'text-center' : ''} ${
        light ? 'text-white' : 'text-ink'
      }`}
    >
      {children}
    </h2>
  );
}

export function Divider({ ornament = '◆' }) {
  return (
    <div className="flex items-center justify-center gap-4 my-10">
      <div className="h-px w-14 bg-accent-25" />
      {ornament === '◆' ? (
        <div className="w-1.5 h-1.5 rotate-45 bg-accent-50" />
      ) : (
        <span className="text-accent-50 text-xs">{ornament}</span>
      )}
      <div className="h-px w-14 bg-accent-25" />
    </div>
  );
}

export function Badge({ children }) {
  return (
    <span className="inline-block border border-accent-40 text-accent text-[9px] uppercase tracking-[0.3em] px-3 py-1 rounded-full font-light">
      {children}
    </span>
  );
}

export function MapsLink({ href, children = 'Ver Ubicación' }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white text-xs uppercase tracking-[0.2em] px-7 py-3.5 hover:bg-accent hover:text-neutral-900 transition-all duration-300"
    >
      {children}
    </a>
  );
}
