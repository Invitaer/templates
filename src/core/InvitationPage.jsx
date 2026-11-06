import { Suspense, useEffect, useMemo } from 'react';
import { parseInvitationUrl } from './url.js';
import { themeToCssVars } from './theme.js';
import { useInvitation } from './useInvitation.js';
import { LoadingScreen, NotFoundScreen } from './screens.jsx';
import { designRegistry } from '../designs/registry.js';

export default function InvitationPage() {
  const { slug, guestId, previewGuestName } = useMemo(() => parseInvitationUrl(), []);
  const { data: invitation, isPending, isError } = useInvitation(slug, guestId);
  // No id on purpose: useRsvp only sends a confirmation for a guest with an id.
  const previewGuest = useMemo(
    () => (previewGuestName ? { name: previewGuestName } : null),
    [previewGuestName],
  );

  const hero = invitation?.sections?.find((s) => s.type === 'hero');
  const title = hero?.data?.celebrantNames;
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);

  if (!slug) return <NotFoundScreen />;
  if (isPending) return <LoadingScreen />;
  if (isError || !invitation) return <NotFoundScreen />;

  const eventType = invitation.metadata?.eventType;
  const Design = Object.hasOwn(designRegistry, eventType) ? designRegistry[eventType] : null;
  if (!Design) return <NotFoundScreen />;

  return (
    <div style={themeToCssVars(invitation.theme)}>
      <Suspense fallback={<LoadingScreen />}>
        <Design invitation={invitation} guest={invitation.guest ?? previewGuest} slug={slug} />
      </Suspense>
    </div>
  );
}
