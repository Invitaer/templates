import { useEffect } from 'react';

// Sent by the dashboard editor ("Ver" link) to scroll its preview iframe.
// Must match `user_dashboard/src/lib/invitation.ts`.
export const SHOW_SECTION_MESSAGE = 'invitae:show-section';

// `section-{type}-{n}`: n counts the earlier sections of the same type in
// order, hidden ones included, so it matches the dashboard's numbering.
function withAnchors(sections) {
  const seen = {};
  return sections.map((section) => {
    const occurrence = seen[section.type] ?? 0;
    seen[section.type] = occurrence + 1;
    return { section, anchor: `section-${section.type}-${occurrence}` };
  });
}

function useShowSectionMessages() {
  useEffect(() => {
    const onMessage = (event) => {
      const { type, anchor } = event.data || {};
      if (type !== SHOW_SECTION_MESSAGE || typeof anchor !== 'string') return;
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);
}

// Renders invitation.sections with the registry of the active design:
// sorted by `order`, `enabled: false` skipped, unknown types skipped silently.
export default function SectionRenderer({ sections, registry, context }) {
  useShowSectionMessages();

  const list = Array.isArray(sections) ? sections.filter(Boolean) : [];
  const visible = withAnchors([...list].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))).filter(
    ({ section }) => section.enabled !== false,
  );

  return (
    <>
      {visible.map(({ section, anchor }) => {
        const Component = registry[section.type];
        if (!Component) return null;
        return (
          <div key={anchor} id={anchor}>
            <Component data={section.data || {}} {...context} />
          </div>
        );
      })}
    </>
  );
}
