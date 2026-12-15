import { ticketsLabel } from '../../core/text.js';

// Hero block that shows who the invitation is for. Renders nothing without a guest.
export default function GuestGreeting({ guest }) {
  if (!guest?.name) return null;
  return (
    <div className="mb-8">
      <p className="uppercase tracking-[0.4em] text-[9px] text-white/50 mb-2">Invitación especial para</p>
      <p className="text-accent font-serif italic text-xl md:text-2xl">{guest.name}</p>
      {guest.tickets != null && (
        <p className="text-white/60 text-xs tracking-[0.25em] uppercase mt-2">{ticketsLabel(guest.tickets)}</p>
      )}
    </div>
  );
}
