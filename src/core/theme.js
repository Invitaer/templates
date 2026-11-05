// Maps `invitation.theme` to the CSS variables consumed by index.css, so colour
// edits made from the dashboard show up without touching the designs.
const DEFAULT_THEME = {
  bgBase: '#f8f5f1',
  bgCard: '#ffffff',
  accent: '#c9a96e',
  text: '#1a1a1a',
};

export function themeToCssVars(theme) {
  const t = { ...DEFAULT_THEME, ...(theme || {}) };
  return {
    '--bg-base': t.bgBase || DEFAULT_THEME.bgBase,
    '--bg-card': t.bgCard || DEFAULT_THEME.bgCard,
    '--accent': t.accent || DEFAULT_THEME.accent,
    '--ink': t.text || DEFAULT_THEME.text,
  };
}
