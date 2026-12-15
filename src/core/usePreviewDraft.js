import { useEffect, useState } from 'react';

// Live preview for the dashboard editor. Must match
// `user_dashboard/src/lib/invitation.ts`.
const PREVIEW_READY_MESSAGE = 'invitae:preview-ready';
const PREVIEW_DRAFT_MESSAGE = 'invitae:preview-draft';

function isInvitation(value) {
  return Boolean(value) && typeof value === 'object' && Array.isArray(value.sections);
}

// Returns the last draft sent by the embedding dashboard, or null to show the
// saved invitation. Only enabled in preview mode, and only the parent window
// may send drafts, so a guest's page always shows what is stored.
export function usePreviewDraft(enabled) {
  const [draft, setDraft] = useState(null);

  useEffect(() => {
    if (!enabled || window.parent === window) return undefined;
    const onMessage = (event) => {
      if (event.source !== window.parent) return;
      const { type, invitation } = event.data || {};
      if (type === PREVIEW_DRAFT_MESSAGE && isInvitation(invitation)) setDraft(invitation);
    };
    window.addEventListener('message', onMessage);
    // Carries no data; the dashboard answers with its current draft.
    window.parent.postMessage({ type: PREVIEW_READY_MESSAGE }, '*');
    return () => window.removeEventListener('message', onMessage);
  }, [enabled]);

  return draft;
}
