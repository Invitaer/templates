import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { SHOW_SECTION_MESSAGE } from '../../core/SectionRenderer.jsx';
import { ticketsLabel } from '../../core/text.js';
import { TwineAndBouquet } from './ornaments.jsx';
import { NamesSheet } from './sections.jsx';

// The hero's sheet in the page: where the card lands when it zooms out.
const TARGET_ID = 'rustic-names';

// How long the opening sequence runs before the intro is removed. Must match
// rustic.css: the card finishes its zoom at 1.3s + 1.8s.
const OPENING_MS = 3150;

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

// Keeps the page from scrolling while the envelope is sealed, at the top, so
// the hero's sheet sits right where the card will land.
function useScrollLock() {
  useLayoutEffect(() => {
    const { documentElement: html, body } = document;
    const previous = { html: html.style.overflow, body: body.style.overflow, restore: history.scrollRestoration };
    history.scrollRestoration = 'manual';
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    return () => {
      html.style.overflow = previous.html;
      body.style.overflow = previous.body;
      history.scrollRestoration = previous.restore;
    };
  }, []);
}

// Size and travel of the card: it is the real sheet (same width and height,
// so the text wraps the same), scaled down to fit inside the envelope, and
// `dx`/`dy` move its center onto the sheet's center in the page.
function useCardGeometry(envelopeRef) {
  const [geometry, setGeometry] = useState(null);
  useLayoutEffect(() => {
    const target = document.getElementById(TARGET_ID);
    const envelope = envelopeRef.current;
    if (!target || !envelope) return undefined;
    const measure = () => {
      const t = target.getBoundingClientRect();
      const e = envelope.getBoundingClientRect();
      if (!t.width || !t.height) return;
      // The page is locked at the top; a hero placed further down still
      // lands near the top of the screen instead of off it.
      const top = t.top < window.innerHeight ? t.top : 40;
      setGeometry({
        width: t.width,
        height: t.height,
        scale: Math.min((e.width * 0.9) / t.width, (e.height * 0.9) / t.height),
        dx: t.left + t.width / 2 - (e.left + e.width / 2),
        dy: top + t.height / 2 - (e.top + e.height / 2),
      });
    };
    measure();
    // The script font loads late and changes the sheet's height.
    const observer = new ResizeObserver(measure);
    observer.observe(target);
    observer.observe(envelope);
    return () => observer.disconnect();
  }, [envelopeRef]);
  return geometry;
}

// Full-screen kraft envelope over the invitation. Scrolling is locked until
// the knot is clicked; then the knot unties, the flowers lift away, the flap
// opens and the card inside zooms out until it becomes the hero's sheet, at
// which point the screen is removed. Built from the hero section's data.
//
// The dashboard editor's "Ver" link (SHOW_SECTION_MESSAGE) opens it at once,
// so the preview can still jump to any section.
export default function EnvelopeIntro({ hero, guest, onOpened }) {
  const [open, setOpen] = useState(false);
  const envelopeRef = useRef(null);
  const geometry = useCardGeometry(envelopeRef);
  useScrollLock();

  useEffect(() => {
    if (!open) return undefined;
    const id = setTimeout(onOpened, prefersReducedMotion() ? 0 : OPENING_MS);
    return () => clearTimeout(id);
  }, [open, onOpened]);

  useEffect(() => {
    const onMessage = (event) => {
      const { type, anchor } = event.data || {};
      if (type !== SHOW_SECTION_MESSAGE || typeof anchor !== 'string') return;
      onOpened();
      // SectionRenderer's own scroll ran while the page was still locked.
      requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: 'start' }));
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [onOpened]);

  const cardStyle = geometry && {
    width: geometry.width,
    height: geometry.height,
    '--rr-card-scale': geometry.scale,
    '--rr-card-dx': `${geometry.dx}px`,
    '--rr-card-dy': `${geometry.dy}px`,
  };

  return (
    <section
      data-open={open}
      role="dialog"
      aria-modal="true"
      aria-label={`Invitación de ${hero.celebrantNames || 'boda'}`}
      className="rr-intro fixed inset-0 z-[60] overflow-hidden flex flex-col items-center justify-center gap-8 px-5 py-10"
    >
      <div className="rr-intro-table rustic-table absolute inset-0 -z-10" />

      <div ref={envelopeRef} className="rr-envelope relative aspect-[7/10] h-[min(30rem,68svh,121vw)]">
        <div className="rr-envelope-back rustic-envelope-back absolute inset-0 rounded-[3px] shadow-[0_20px_28px_rgba(30,15,5,0.5)]" />

        {/* The card inside: the hero's own sheet, hidden by the flap until
            it opens. Decorative copy, the page keeps the real heading. */}
        {geometry && (
          <NamesSheet as="div" aria-hidden="true" data={hero} animated={false} className="rr-card" style={cardStyle} />
        )}

        <div className="rr-flap absolute top-0 left-0 bottom-0 w-[72%] [filter:drop-shadow(3px_0_3px_rgba(60,35,15,0.35))]">
          <div className="rustic-envelope-flap w-full h-full flex flex-col justify-end px-6 pb-[9%]">
            {guest?.name && (
              <>
                <p className="rustic-script text-3xl leading-none">Para</p>
                <p className="rustic-caps !tracking-[0.2em]">{guest.name}</p>
                {guest.tickets != null && <p className="text-sm italic mt-1">{ticketsLabel(guest.tickets)}</p>}
              </>
            )}
          </div>
        </div>
        <TwineAndBouquet className="absolute left-0 right-0 top-[29.5%] w-full h-1/2" />

        {/* Invisible hit area over the knot (x 173/280, band at 54.5% of the
            height). Only a keyboard focus ring ever shows. */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          disabled={open}
          aria-label="Abrir la invitación"
          className="rr-knot-button absolute left-[61.8%] top-[54.5%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3e6d0] disabled:cursor-default"
        />
      </div>

      <p className="rr-intro-label rustic-caps text-center text-[#f3e6d0]">Clic en el nudo para Abrir</p>
    </section>
  );
}
