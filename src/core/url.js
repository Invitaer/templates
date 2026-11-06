// The first path segment is the invitation slug. The guest id travels in the
// `uuid_guess` query param (legacy links used `guest`). `preview_guest` is a
// display name only, used by the dashboard editor preview; it is ignored when a
// real guest id is present.
export function parseInvitationUrl(location = window.location) {
  const segments = location.pathname.split('/').filter(Boolean);
  const slug = segments[0] ? decodeURIComponent(segments[0]) : null;
  const params = new URLSearchParams(location.search);
  const guestId = params.get('uuid_guess') || params.get('guest') || null;
  const previewGuestName = guestId ? null : params.get('preview_guest')?.trim() || null;
  return { slug, guestId, previewGuestName };
}
