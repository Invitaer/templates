// Renders invitation.sections with the registry of the active design:
// sorted by `order`, `enabled: false` skipped, unknown types skipped silently.
export default function SectionRenderer({ sections, registry, context }) {
  const list = Array.isArray(sections) ? sections : [];
  const visible = list
    .filter((section) => section && section.enabled !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <>
      {visible.map((section, index) => {
        const Component = registry[section.type];
        if (!Component) return null;
        return <Component key={`${section.type}-${index}`} data={section.data || {}} {...context} />;
      })}
    </>
  );
}
