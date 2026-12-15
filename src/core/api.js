// API client for the public invitation endpoints. No auth, no caching.
const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(status) {
    super(`HTTP ${status}`);
    this.name = 'ApiError';
    this.status = status;
  }
}

// With a guestId the personalized endpoint is used: same InvitationDto plus
// a `guest` object ({ id, name, tickets, rsvpStatus }).
export async function fetchInvitation(slug, guestId) {
  const base = `/invitae/invitation/${encodeURIComponent(slug)}`;
  const path = guestId ? `${base}/guest/${encodeURIComponent(guestId)}` : base;
  const res = await fetch(`${API_BASE}${path}`, {
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new ApiError(res.status);
  return res.json();
}

// The confirm endpoint whitelists exactly { slug, guestId, attending }.
export async function confirmAttendance({ slug, guestId, attending }) {
  const res = await fetch(`${API_BASE}/invitae/confirm`, {
    method: 'POST',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slug, guestId, attending }),
  });
  if (!res.ok) throw new ApiError(res.status);
  return res.json().catch(() => ({}));
}
