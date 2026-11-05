import { useQuery } from '@tanstack/react-query';
import { fetchInvitation } from './api.js';

// Never cache across reloads or re-mounts: the dashboard edits the payload and
// reloads the page after each save.
export function useInvitation(slug, guestId) {
  return useQuery({
    queryKey: ['invitation', slug, guestId],
    queryFn: () => fetchInvitation(slug, guestId),
    enabled: Boolean(slug),
    staleTime: 0,
    gcTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
  });
}
