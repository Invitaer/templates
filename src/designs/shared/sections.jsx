import { useState } from 'react';
import { asArray } from '../../core/text.js';
import { useCountdown } from '../../core/useCountdown.js';
import { Badge, SectionLabel, SectionTitle } from './ui.jsx';

// Sections that look the same in every design. A design can override any of
// them in its own registry.

export function CountdownSection({ data }) {
  const t = useCountdown(data.targetDate);
  const labels = data.labels || {};

  if (t.finished) {
    return (
      <section id="countdown" className="py-24 px-6 bg-card text-center">
        <h2 className="text-4xl font-serif text-accent">{data.finishedMessage}</h2>
      </section>
    );
  }

  const entries = [
    [t.days, labels.days],
    [t.hours, labels.hours],
    [t.minutes, labels.minutes],
    [t.seconds, labels.seconds],
  ];

  return (
    <section id="countdown" className="py-24 px-6 bg-card border-y border-neutral-100">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Falta Muy Poco" />
        <SectionTitle>Cuenta Regresiva</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {entries.map(([value, label], i) => (
            <div
              key={i}
              className="rounded-3xl bg-base p-8 border-t-2 border-accent-30 shadow-sm hover:border-accent-70 transition-colors duration-300"
            >
              <div className="text-5xl md:text-6xl font-serif text-accent mb-3 tabular-nums tracking-tight">
                {String(value).padStart(2, '0')}
              </div>
              <div className="uppercase tracking-[0.3em] text-[9px] text-neutral-400">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GodparentsSection({ data }) {
  return (
    <section className="py-24 px-6 bg-base">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Padrinos" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {asArray(data.godparents).map((gp, i) => (
            <div
              key={i}
              className="rounded-3xl bg-card border border-neutral-100 p-8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-6 h-px bg-accent-40 mb-4 group-hover:w-10 transition-all duration-300" />
              <p className="text-[9px] text-accent uppercase tracking-[0.35em] mb-3">{gp.category}</p>
              <p className="text-xl font-serif text-ink">{gp.names}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteSection({ data }) {
  return (
    <section className="py-28 px-6 bg-[#111010] text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 50%, var(--accent) 0%, transparent 60%), radial-gradient(circle at 75% 50%, var(--accent) 0%, transparent 60%)',
        }}
      />
      <div className="relative max-w-3xl mx-auto text-center">
        <div className="text-8xl font-serif text-accent-20 leading-none select-none mb-2">"</div>
        <blockquote className="text-2xl md:text-3xl font-serif italic leading-relaxed text-white/85 mb-10">
          {data.quote}
        </blockquote>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-12 bg-accent-30" />
          <div className="w-1 h-1 rotate-45 bg-accent-50" />
          <div className="h-px w-12 bg-accent-30" />
        </div>
        {data.author && (
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/35 font-light">— {data.author}</p>
        )}
      </div>
    </section>
  );
}

export function TimelineSection({ data }) {
  return (
    <section className="py-24 px-6 bg-base">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Itinerario" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="space-y-3 text-left">
          {asArray(data.events).map((event, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 rounded-3xl bg-card border border-neutral-100 px-8 py-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 border-l-4 border-l-accent-30 hover:border-l-accent-70"
            >
              <div className="text-lg font-serif text-accent sm:min-w-[90px]">{event.hour}</div>
              <div className="w-px h-8 bg-neutral-200 hidden sm:block" />
              <div>
                <div className="font-medium text-ink">{event.title}</div>
                <div className="text-neutral-400 text-sm mt-0.5">{event.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DresscodeSection({ data }) {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Dress Code" />
        <SectionTitle>{data.mode}</SectionTitle>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-base p-10 border border-neutral-100">
            <p className="text-[9px] text-accent uppercase tracking-[0.4em] mb-8">Paleta de Colores</p>
            <div className="space-y-3">
              {asArray(data.colors).map((color, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 rounded-2xl bg-card border border-neutral-100 px-5 py-4 hover:border-accent-30 transition-colors duration-200"
                >
                  <div
                    className="w-8 h-8 rounded-full border border-neutral-200 flex-shrink-0 shadow-sm"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-sm text-neutral-700">{color.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-base p-10 border border-neutral-100">
            <p className="text-[9px] text-accent uppercase tracking-[0.4em] mb-8">Por favor evitar</p>
            <div className="space-y-5 text-left">
              {asArray(data.restrictions).map((r, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-400 text-xs leading-none">✕</span>
                  </div>
                  <p className="text-sm text-neutral-600 leading-7">{r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GallerySection({ data }) {
  return (
    <section className="py-24 px-6 bg-base">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel text="Galería" />
          <SectionTitle>{data.title}</SectionTitle>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {asArray(data.images).map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-[24px] ${index === 0 ? 'md:row-span-2' : ''}`}
            >
              <img
                src={image.src}
                alt={image.alt || ''}
                loading="lazy"
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  index === 0 ? 'h-52 md:h-full' : 'h-52 md:h-64'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VideoSection({ data }) {
  if (!data.videoUrl) return null;
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Video" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-neutral-900/5">
          <video controls poster={data.poster} className="w-full aspect-video object-cover">
            <source src={data.videoUrl} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}

export function AccommodationSection({ data }) {
  const discounts = asArray(data.discounts);
  return (
    <section className="py-24 px-6 bg-base">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Hospedaje" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {asArray(data.hotels).map((hotel, i) => (
            <div
              key={i}
              className="rounded-3xl bg-card border border-neutral-100 p-8 shadow-sm text-left hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center gap-0.5 mb-5">
                {Array.from({ length: Math.max(0, Math.min(5, Number(hotel.stars) || 0)) }).map((_, s) => (
                  <span key={s} className="text-accent text-sm">★</span>
                ))}
              </div>
              <h3 className="text-xl font-serif mb-3 leading-tight">{hotel.name}</h3>
              <p className="text-neutral-400 text-xs mb-1 leading-5">{hotel.address}</p>
              <p className="text-accent text-xs mb-5">{hotel.distance}</p>
              <div className="w-full h-px bg-neutral-100 mb-5" />
              <a href={`tel:${hotel.phone}`} className="text-xs font-medium text-neutral-600 hover:text-accent transition-colors">
                {hotel.phone}
              </a>
            </div>
          ))}
        </div>
        {discounts.length > 0 && (
          <div className="rounded-3xl bg-card border border-accent-20 p-8 md:p-10 shadow-sm">
            <p className="text-[9px] text-accent uppercase tracking-[0.4em] mb-8">Códigos de Descuento Exclusivos</p>
            <div className="grid md:grid-cols-2 gap-4">
              {discounts.map((d, i) => (
                <div key={i} className="bg-base rounded-2xl p-6 text-left border border-neutral-100">
                  <p className="font-serif text-lg mb-1">{d.hotel}</p>
                  <p className="text-neutral-400 text-xs mb-4">{d.discount}</p>
                  <code className="inline-block bg-accent-10 text-accent border border-accent-20 px-4 py-2 rounded-xl text-xs font-mono tracking-wider">
                    {d.code}
                  </code>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function TransportationSection({ data }) {
  const shuttle = data.shuttleInfo;
  const cards = [
    shuttle?.enabled && {
      icon: '🚌',
      label: 'Shuttle',
      lines: [shuttle.departure, shuttle.return],
      note: shuttle.note,
    },
    data.parking && { icon: '🚗', label: 'Estacionamiento', lines: [data.parking] },
    data.uberCode && { icon: '📱', label: 'Uber / Taxi', lines: [data.uberCode] },
  ].filter(Boolean);
  if (cards.length === 0) return null;

  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Transporte" />
        <SectionTitle>Cómo Llegar</SectionTitle>
        <div className="grid md:grid-cols-3 gap-5">
          {cards.map((card) => (
            <div
              key={card.label}
              className="rounded-3xl bg-base p-8 border border-neutral-100 text-left hover:border-accent-20 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-card border border-neutral-100 flex items-center justify-center text-2xl mb-6 shadow-sm">
                {card.icon}
              </div>
              <p className="text-[9px] text-accent uppercase tracking-[0.35em] mb-4">{card.label}</p>
              <div className="space-y-2">
                {card.lines.filter(Boolean).map((line, i) => (
                  <p key={i} className="text-sm text-neutral-600 leading-6">{line}</p>
                ))}
                {card.note && (
                  <p className="text-xs text-neutral-400 italic mt-3 pt-3 border-t border-neutral-200">{card.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GiftRegistrySection({ data }) {
  const [copied, setCopied] = useState(false);
  const stores = asArray(data.stores);
  const bank = data.bankAccount;

  const handleCopy = () => {
    navigator.clipboard?.writeText(bank.clabe);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24 px-6 bg-base">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Mesa de Regalos" />
        <SectionTitle>{data.title}</SectionTitle>
        {data.message && <p className="text-neutral-500 leading-8 mb-14 max-w-2xl mx-auto">{data.message}</p>}
        <div className="grid md:grid-cols-3 gap-5">
          {stores.map((store, i) => (
            <div
              key={i}
              className="rounded-3xl border border-neutral-200 bg-card p-10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-6 h-px bg-accent-40 mb-6 group-hover:w-12 transition-all duration-300" />
              <h3 className="text-2xl font-serif mb-2">{store.name}</h3>
              <p className="text-neutral-400 text-sm mb-8">{store.detail}</p>
              {store.url && store.url !== '#' && (
                <a
                  href={store.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-full border border-neutral-800 px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300"
                >
                  Ver Mesa
                </a>
              )}
            </div>
          ))}
          {bank?.clabe && (
            <div className="rounded-3xl border border-accent-30 bg-card p-10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group">
              <div className="w-6 h-px bg-accent-40 mb-6 group-hover:w-12 transition-all duration-300" />
              <h3 className="text-2xl font-serif mb-2">{bank.bank}</h3>
              <p className="text-neutral-400 text-sm mb-1">{bank.note}</p>
              <p className="text-xs text-neutral-500 font-mono mb-1 mt-4">{bank.clabe}</p>
              <p className="text-xs text-neutral-400 mb-8">{bank.beneficiary}</p>
              <button
                onClick={handleCopy}
                className={`inline-block rounded-full px-6 py-3 text-xs uppercase tracking-[0.2em] transition-all duration-300 border ${
                  copied
                    ? 'bg-accent border-accent text-white'
                    : 'border-neutral-800 hover:bg-neutral-900 hover:text-white hover:border-neutral-900'
                }`}
              >
                {copied ? '¡Copiado!' : 'Copiar CLABE'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ data }) {
  const [open, setOpen] = useState(null);
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel text="FAQ" />
          <SectionTitle>{data.title}</SectionTitle>
        </div>
        <div className="space-y-3">
          {asArray(data.questions).map((item, i) => (
            <div
              key={i}
              className={`rounded-3xl border overflow-hidden transition-colors duration-300 ${
                open === i ? 'border-accent-30 shadow-sm' : 'border-neutral-200 hover:border-neutral-300'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-8 py-6 text-left hover:bg-neutral-50/50 transition-colors"
              >
                <span className="font-medium pr-4 text-ink">{item.q}</span>
                <span
                  className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 text-sm transition-all duration-300 ${
                    open === i ? 'border-accent-40 bg-accent-10 text-accent' : 'border-neutral-200 text-neutral-400'
                  }`}
                >
                  {open === i ? '−' : '+'}
                </span>
              </button>
              {open === i && (
                <div className="px-8 pb-7 pt-1">
                  <div className="w-8 h-px bg-accent-30 mb-4" />
                  <p className="text-neutral-500 leading-8 text-sm">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SocialWallSection({ data }) {
  const feed = asArray(data.instagramFeed);
  return (
    <section className="py-24 px-6 bg-base">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Social Wall" />
        <SectionTitle>Comparte El Momento</SectionTitle>
        {data.message && <p className="text-neutral-500 mb-4 leading-8">{data.message}</p>}
        <p className="text-3xl font-serif text-ink mb-14 italic">{data.hashtag}</p>
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 9 }).map((_, i) =>
            feed[i] ? (
              <img key={i} src={feed[i]} alt="" loading="lazy" className="aspect-square w-full object-cover rounded-2xl" />
            ) : (
              <div
                key={i}
                className="aspect-square rounded-2xl bg-card border border-neutral-200 flex flex-col items-center justify-center gap-2"
              >
                <span className="text-2xl opacity-30">📸</span>
                <p className="text-neutral-300 text-[9px] tracking-wider">{data.hashtag}</p>
              </div>
            ),
          )}
        </div>
        {data.instagramHandle && (
          <p className="mt-10 text-neutral-400 text-sm">
            Síguenos en Instagram: <span className="text-accent font-medium">{data.instagramHandle}</span>
          </p>
        )}
      </div>
    </section>
  );
}

// Image + details card used by the ceremony and reception sections.
export function EventCard({ badge, title, lines, image, mapsLink, flip = false }) {
  return (
    <div className="grid md:grid-cols-2 gap-0 rounded-[32px] overflow-hidden bg-base border border-neutral-100 shadow-sm">
      <div className={`relative h-72 md:h-auto overflow-hidden ${flip ? 'md:order-2' : ''}`}>
        {image && <img src={image} alt={badge} className="absolute inset-0 w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-5 left-6">
          <Badge>{badge}</Badge>
        </div>
      </div>
      <div className="p-10 md:p-14 flex flex-col justify-center text-left">
        <h3 className="text-3xl md:text-4xl font-serif mb-6">{title}</h3>
        <div className="space-y-2 mb-8">
          {lines.filter(Boolean).map((line, i) => (
            <p key={i} className={`flex items-start gap-2 text-sm ${i === 0 ? 'text-neutral-600' : 'text-neutral-500'}`}>
              <span className={`text-xs mt-0.5 ${i === 0 ? 'text-accent' : 'text-accent-40'}`}>◆</span>
              {line}
            </p>
          ))}
        </div>
        {mapsLink}
      </div>
    </div>
  );
}
