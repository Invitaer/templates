import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { confirmAttendance } from './api.js';

// RSVP state for a known guest. Without a guest (preview link) the form still
// works locally but nothing is sent.
export function useRsvp({ slug, guest }) {
  const canConfirm = Boolean(guest?.id && slug);
  const answered = guest?.rsvpStatus === 'ACCEPTED' || guest?.rsvpStatus === 'DECLINED';
  const [attending, setAttending] = useState(guest?.rsvpStatus !== 'DECLINED');
  const [done, setDone] = useState(answered);
  const mutation = useMutation({ mutationFn: confirmAttendance });

  const submit = async () => {
    if (!canConfirm) {
      setDone(true);
      return;
    }
    try {
      await mutation.mutateAsync({ slug, guestId: guest.id, attending });
      setDone(true);
    } catch {
      // surfaced through `error`
    }
  };

  return {
    canConfirm,
    attending,
    setAttending,
    done,
    reopen: () => {
      mutation.reset();
      setDone(false);
    },
    sending: mutation.isPending,
    error: mutation.isError ? 'No pudimos registrar tu confirmación. Intenta de nuevo.' : '',
    submit,
  };
}
