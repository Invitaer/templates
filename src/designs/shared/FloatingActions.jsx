import { useEffect, useRef, useState } from 'react';

// Music toggle, maps shortcut, WhatsApp and scroll-to-top. Reads
// `settings` and `assets` from the invitation payload. A design can leave the
// WhatsApp button out with `whatsapp={false}`.
export default function FloatingActions({ settings = {}, assets = {}, whatsapp = true }) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Browsers block audio until the first gesture: start on the first interaction.
  useEffect(() => {
    if (!assets.music || !settings.musicAutoplay) return undefined;
    const start = () => {
      audioRef.current?.play().then(() => setMusicOn(true)).catch(() => {});
    };
    window.addEventListener('pointerdown', start, { once: true });
    return () => window.removeEventListener('pointerdown', start);
  }, [assets.music, settings.musicAutoplay]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) audio.pause();
    else audio.play().catch(() => {});
    setMusicOn((prev) => !prev);
  };

  const base = 'w-11 h-11 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 text-sm border';
  const light = `${base} bg-white border-neutral-200 text-neutral-500 hover:border-accent hover:text-accent`;

  return (
    <>
      {assets.music && <audio ref={audioRef} src={assets.music} loop preload="none" />}
      <div className="fixed bottom-6 right-5 z-50 flex flex-col items-center gap-2.5">
        {showScrollTop && (
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={light} aria-label="Inicio">
            ↑
          </button>
        )}
        {settings.mapsUrl && (
          <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className={light} aria-label="Ver mapa">
            📍
          </a>
        )}
        {whatsapp && settings.whatsappNumber && (
          <a
            href={`https://wa.me/${settings.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className={`${base} bg-[#25d366] border-[#25d366] text-white hover:bg-[#1ebe5d] hover:border-[#1ebe5d]`}
            aria-label="WhatsApp"
          >
            💬
          </a>
        )}
        {assets.music && (
          <button
            onClick={toggleMusic}
            className={`${base} ${
              musicOn
                ? 'bg-accent border-accent text-neutral-900'
                : 'bg-neutral-900 border-neutral-700 text-white hover:bg-accent hover:border-accent hover:text-neutral-900'
            }`}
            aria-label={musicOn ? 'Pausar música' : 'Reproducir música'}
          >
            {musicOn ? '♫' : '♪'}
          </button>
        )}
      </div>
    </>
  );
}
