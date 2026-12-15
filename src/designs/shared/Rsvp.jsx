import { firstNameOf, ticketsLabel } from '../../core/text.js';
import { useRsvp } from '../../core/useRsvp.js';
import { Divider, SectionLabel, SectionTitle } from './ui.jsx';

export function RsvpSection({ data, guest, slug }) {
  const rsvp = useRsvp({ slug, guest });
  const firstName = firstNameOf(guest?.name);

  if (data.enabled === false) return null;

  if (rsvp.done) {
    const declined = !rsvp.attending;
    return (
      <section id="rsvp" className="py-24 px-6 bg-[#0e0d0d] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-16 h-16 rounded-full border border-accent-40 flex items-center justify-center mx-auto mb-8 text-2xl text-accent">
            {declined ? '♡' : '✓'}
          </div>
          <h2 className="text-4xl font-serif mb-4">{declined ? 'Gracias por avisarnos' : '¡Gracias por confirmar!'}</h2>
          <Divider />
          <p className="text-white/50 leading-8">
            {declined
              ? `Lamentamos que no puedas acompañarnos${firstName ? `, ${firstName}` : ''}. Te tendremos presente.`
              : `Estamos muy felices de saber que estarás con nosotros${firstName ? `, ${firstName}` : ''}.`}
          </p>
          {rsvp.canConfirm && (
            <button
              type="button"
              onClick={rsvp.reopen}
              className="mt-10 text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-accent transition-colors"
            >
              Cambiar mi respuesta
            </button>
          )}
        </div>
      </section>
    );
  }

  const options = [
    { value: true, label: '✓  Asistiré' },
    { value: false, label: '✕  No podré ir' },
  ];

  return (
    <section id="rsvp" className="py-24 px-6 bg-[#0e0d0d] text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-accent-10 blur-3xl" />
      <div className="relative max-w-3xl mx-auto text-center">
        <SectionLabel text="RSVP" light />
        <SectionTitle light>Confirma Tu Asistencia</SectionTitle>

        {firstName && <p className="text-accent font-serif italic text-xl mb-4">Hola, {firstName}</p>}
        {data.message && <p className="text-white/50 leading-8 mb-4">{data.message}</p>}
        {data.deadline && (
          <p className="inline-block border border-accent-25 text-accent text-[9px] uppercase tracking-[0.4em] px-4 py-2 rounded-full mb-12">
            Antes del {data.deadline}
          </p>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            rsvp.submit();
          }}
          className="space-y-4 text-left"
        >
          {guest?.name && (
            <div className="w-full rounded-2xl bg-white/5 border border-white/10 px-6 py-5 text-sm flex items-center justify-between gap-4">
              <div>
                <p className="text-white/80">{guest.name}</p>
                {guest.tickets != null && (
                  <p className="text-accent text-xs mt-1 tracking-wide">{ticketsLabel(guest.tickets)} para ti</p>
                )}
              </div>
              <span className="text-[9px] uppercase tracking-[0.3em] text-accent-60 whitespace-nowrap">Tu invitación</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {options.map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => rsvp.setAttending(opt.value)}
                className={`rounded-2xl border py-4 text-xs uppercase tracking-[0.2em] transition-all duration-300 ${
                  rsvp.attending === opt.value
                    ? opt.value
                      ? 'bg-accent border-accent text-neutral-900 font-medium'
                      : 'bg-white border-white text-neutral-900'
                    : 'border-white/10 text-white/40 hover:border-white/25'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {rsvp.error && <p className="text-red-300/80 text-xs text-center">{rsvp.error}</p>}

          <button
            type="submit"
            disabled={rsvp.sending}
            className="w-full rounded-full bg-accent text-neutral-900 py-5 uppercase tracking-[0.25em] text-xs font-medium hover:opacity-90 transition-opacity duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {rsvp.sending ? 'Enviando…' : 'Enviar Confirmación'}
          </button>
        </form>

        {data.whatsappNumber && (
          <div className="mt-10 pt-10 border-t border-white/10 text-center">
            <p className="text-white/30 text-xs mb-5 uppercase tracking-[0.3em]">También por WhatsApp</p>
            <a
              href={`https://wa.me/${data.whatsappNumber}?text=Hola!%20Confirmo%20mi%20asistencia`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#25d366]/40 text-[#25d366]/80 px-7 py-3 text-xs hover:bg-[#25d366] hover:text-white hover:border-[#25d366] transition-all duration-300"
            >
              Confirmar por WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
