import WeddingInvitationTemplate from '../template_invitacion_boda_react_tailwind_2026.jsx';

function resolveSlug(defaultSlug) {
  if (typeof window === 'undefined') return defaultSlug;
  const segments = window.location.pathname.split('/').filter(Boolean);
  return segments[segments.length - 1] || defaultSlug;
}

// Each guest opens a personalized link: /<slug>?guest=<guestId>.
// The guestId scopes the fetch to that guest (name + tickets + rsvp status).
function resolveGuestId() {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('guest');
}

export default function App() {
  const slug = resolveSlug('valeria-daniel-2026');
  const guestId = resolveGuestId();
  return <WeddingInvitationTemplate slug={slug} guestId={guestId} />;
}
