import { lazy } from 'react';

// metadata.eventType → metadata.design → design. Each design is code-split.
// The first design of each type is its default. Must stay in sync with the API
// catalog (`invitae_api/src/admin/events/event-designs.ts`).
export const designRegistry = {
  wedding: {
    classic: lazy(() => import('./wedding/index.jsx')),
    rustic: lazy(() => import('./wedding-rustic/index.jsx')),
  },
  xv_birth: {
    classic: lazy(() => import('./xv/index.jsx')),
  },
};

// Returns the design to render, or null when the event type has none. An
// unknown or missing design (e.g. content saved before designs existed) falls
// back to the type's default instead of showing "not found".
export function resolveDesign(eventType, design) {
  const designs = Object.hasOwn(designRegistry, eventType) ? designRegistry[eventType] : null;
  if (!designs) return null;
  if (design && Object.hasOwn(designs, design)) return designs[design];
  return Object.values(designs)[0] ?? null;
}
