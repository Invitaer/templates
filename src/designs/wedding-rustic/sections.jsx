import { asArray } from '../../core/text.js';
import { useCountdown } from '../../core/useCountdown.js';
import GuestGreeting from '../shared/GuestGreeting.jsx';
import { CornerGreenery, KraftTag, LeafSprig, RusticHeading, TwineDivider } from './ornaments.jsx';

// Rustic versions of the wedding sections. Each one reads exactly the same
// `data` keys as the classic wedding design, so content edited in the
// dashboard renders in either design without changes.

function RusticMapsLink({ href }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rustic-wood inline-flex items-center gap-2 rounded px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#f6ecd9] shadow-md hover:brightness-110 transition-all duration-300"
    >
      Ver Ubicación
    </a>
  );
}

export function HeroSection({ data, guest, assets }) {
  const background = data.backgroundImage || assets?.heroImage;
  return (
    <section className="rustic-wood rustic-planks relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {background && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{ backgroundImage: `url('${background}')` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a1a0e]/30 via-[#2a1a0e]/45 to-[#2a1a0e]/85" />

      <CornerGreenery className="absolute top-0 left-0 w-40 md:w-56 opacity-90" />
      <CornerGreenery className="absolute top-0 right-0 w-40 md:w-56 opacity-90" flip />

      <div className="relative z-10 w-full max-w-2xl animate-fade-up">
        <div className="rustic-card px-8 py-14 md:px-14 md:py-16 text-center text-[#3d2c1c]">
          <LeafSprig className="absolute -top-8 left-1/2 -translate-x-1/2 w-36 h-20" />
          <div className="[&_p:not(.text-accent)]:!text-[#6b5236]">
            <GuestGreeting guest={guest} />
          </div>
          {data.subtitle && (
            <p className="rustic-hand text-2xl md:text-3xl tracking-[0.25em] text-[#7a5c3c] mb-4">{data.subtitle}</p>
          )}
          <h1 className="rustic-script text-6xl sm:text-7xl md:text-8xl leading-[1.1] text-[#3d2c1c] my-4">
            {data.celebrantNames}
          </h1>
          <TwineDivider className="!my-6" />
          <p className="font-serif text-lg md:text-xl tracking-[0.12em] text-[#5b4430] mb-10">{data.eventDate}</p>
          <a
            href="#countdown"
            className="rustic-wood inline-flex items-center gap-3 rounded px-9 py-4 text-[11px] uppercase tracking-[0.3em] text-[#f6ecd9] shadow-lg hover:brightness-110 transition-all duration-300"
          >
            Abrir Invitación
          </a>
        </div>
      </div>

      {data.sideLabel && (
        <div className="hidden lg:flex absolute right-8 bottom-1/3 flex-col items-center gap-3">
          <p className="writing-vertical rustic-hand text-lg tracking-[0.3em] text-[#e9dcc4]/60">{data.sideLabel}</p>
          <div className="w-px h-12 bg-[#e9dcc4]/30" />
        </div>
      )}
    </section>
  );
}

export function CountdownSection({ data }) {
  const t = useCountdown(data.targetDate);
  const labels = data.labels || {};

  if (t.finished) {
    return (
      <section id="countdown" className="py-24 px-6 bg-card text-center">
        <h2 className="rustic-script text-5xl text-accent">{data.finishedMessage}</h2>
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
    <section id="countdown" className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto">
        <RusticHeading label="Falta muy poco" title="Cuenta Regresiva" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {entries.map(([value, label], i) => (
            <div key={i} className="rustic-wood rounded-md px-4 py-8 text-center shadow-lg">
              <div className="text-5xl md:text-6xl font-serif text-[#f6ecd9] tabular-nums mb-2">
                {String(value).padStart(2, '0')}
              </div>
              <div className="rustic-hand text-xl tracking-[0.2em] text-[#e2cfae]">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StorySection({ data }) {
  const items = asArray(data.timelineItems);
  return (
    <section className="py-24 px-6 bg-base">
      <div className="max-w-4xl mx-auto">
        <RusticHeading label={data.title} title={data.headline} />
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px border-l-2 border-dashed border-[#a8875e]/60" />
          <div className="space-y-12">
            {items.map((item, i) => (
              <div
                key={i}
                className={`relative pl-12 md:pl-0 md:w-1/2 ${i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}
              >
                <span
                  className={`absolute top-3 left-[9px] md:left-auto w-4 h-4 rounded-full bg-[#6f7f52] ring-4 ring-[#e7d6b8] ${
                    i % 2 ? 'md:-left-2' : 'md:-right-2'
                  }`}
                />
                <div className="rustic-card p-8">
                  <KraftTag>{item.year}</KraftTag>
                  <h3 className="text-2xl font-serif mt-4 mb-2 text-ink">{item.title}</h3>
                  <p className="text-[#5b4a38] leading-8">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ParentsSection({ data }) {
  const families = [
    { label: 'Novia', family: data.bride },
    { label: 'Novio', family: data.groom },
  ];
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <RusticHeading label="Familias" title={data.title} />
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {families.map(({ label, family }, i) => (
            <div key={label} className="rustic-card p-10 overflow-hidden">
              <CornerGreenery className="absolute top-0 right-0 w-20" flip={i === 0} />
              <KraftTag>{label}</KraftTag>
              <div className="mt-8 space-y-6">
                {[
                  ['Madre', family?.mother],
                  ['Padre', family?.father],
                ].map(([role, name]) => (
                  <div key={role}>
                    <p className="rustic-hand text-xl tracking-[0.2em] text-accent">{role}</p>
                    <p className="text-xl font-serif text-ink">{name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        {data.message && (
          <p className="text-[#5b4a38] leading-9 italic text-lg font-serif max-w-2xl mx-auto">"{data.message}"</p>
        )}
      </div>
    </section>
  );
}

export function GodparentsSection({ data }) {
  return (
    <section className="py-24 px-6 bg-base">
      <div className="max-w-5xl mx-auto text-center">
        <RusticHeading label="Padrinos" title={data.title} />
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {asArray(data.godparents).map((gp, i) => (
            <div key={i} className="rustic-card p-8 hover:-translate-y-0.5 transition-transform duration-300">
              <p className="rustic-hand text-xl tracking-[0.2em] text-accent mb-2">{gp.category}</p>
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
    <section className="rustic-wood rustic-planks py-28 px-6 relative overflow-hidden">
      <LeafSprig className="absolute left-0 top-6 w-48 opacity-70" />
      <LeafSprig className="absolute right-0 bottom-6 w-48 opacity-70" flip />
      <div className="relative max-w-3xl mx-auto text-center">
        <blockquote className="rustic-script text-3xl md:text-5xl leading-snug text-[#f6ecd9] mb-8">
          {data.quote}
        </blockquote>
        {data.author && (
          <p className="rustic-hand text-2xl tracking-[0.25em] text-[#e2cfae]">— {data.author}</p>
        )}
      </div>
    </section>
  );
}

function VenueCard({ tag, title, lines, image, mapsUrl, flip = false }) {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div className={`rustic-wood p-3 rounded-md shadow-xl ${flip ? 'md:order-2' : ''}`}>
        <div className="relative h-72 md:h-80 overflow-hidden rounded-sm bg-[#3a2818]">
          {image && <img src={image} alt={tag} className="absolute inset-0 w-full h-full object-cover" />}
        </div>
      </div>
      <div className="rustic-card p-10 md:p-12 text-left">
        <CornerGreenery className="absolute top-0 right-0 w-20" flip />
        <KraftTag>{tag}</KraftTag>
        <h3 className="text-3xl md:text-4xl font-serif mt-5 mb-6 text-ink">{title}</h3>
        <div className="space-y-2 mb-8">
          {lines.filter(Boolean).map((line, i) => (
            <p key={i} className="flex items-start gap-3 text-sm text-[#5b4a38]">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-[#6f7f52] flex-shrink-0" />
              {line}
            </p>
          ))}
        </div>
        <RusticMapsLink href={mapsUrl} />
      </div>
    </div>
  );
}

export function CeremonySection({ data }) {
  return (
    <section className="pt-24 pb-8 px-6 bg-base">
      <div className="max-w-6xl mx-auto">
        <VenueCard
          tag="Ceremonia"
          title={data.place}
          lines={[`${data.date} · ${data.time}`, data.address]}
          image={data.image}
          mapsUrl={data.mapsUrl}
        />
      </div>
    </section>
  );
}

export function ReceptionSection({ data }) {
  return (
    <section className="py-8 px-6 bg-base">
      <div className="max-w-6xl mx-auto">
        <VenueCard
          tag="Recepción"
          title={data.venue}
          lines={[`${data.date} · ${data.time}`, data.address, data.parking]}
          image={data.image}
          mapsUrl={data.mapsUrl}
          flip
        />
      </div>
    </section>
  );
}

export function PartySection({ data }) {
  const details = [
    ['Lugar', data.location],
    ['DJ / Música', data.DJ],
    ['Horario', [data.startTime, data.endTime].filter(Boolean).join(' — ')],
  ];
  return (
    <section className="pt-8 pb-24 px-6 bg-base">
      <div className="max-w-6xl mx-auto">
        <div className="rustic-wood rounded-md p-10 md:p-14 relative overflow-hidden shadow-xl text-[#f6ecd9]">
          <CornerGreenery className="absolute top-0 left-0 w-28" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-10 items-center">
            <div>
              <KraftTag>Fiesta</KraftTag>
              {data.title && <h3 className="rustic-script text-4xl md:text-5xl mt-5 mb-8">{data.title}</h3>}
              <div className="grid sm:grid-cols-3 gap-6">
                {details.map(([label, value]) => (
                  <div key={label}>
                    <p className="rustic-hand text-xl tracking-[0.2em] text-[#e2cfae]">{label}</p>
                    <p className="text-sm text-[#f6ecd9]/85 leading-6">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            {data.note && (
              <div className="border-t md:border-t-0 md:border-l border-dashed border-[#e2cfae]/40 pt-6 md:pt-0 md:pl-12 md:max-w-[220px]">
                <p className="text-[#f6ecd9]/70 italic text-sm leading-7">{data.note}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TimelineSection({ data }) {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-3xl mx-auto">
        <RusticHeading label="Itinerario" title={data.title} />
        <div className="space-y-4">
          {asArray(data.events).map((event, i) => (
            <div key={i} className="rustic-card flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 px-8 py-6">
              <div className="rustic-hand text-3xl text-accent sm:min-w-[100px]">{event.hour}</div>
              <LeafSprig className="hidden sm:block w-10 h-6 flex-shrink-0" />
              <div>
                <div className="font-serif text-xl text-ink">{event.title}</div>
                <div className="text-[#6b5a46] text-sm mt-0.5">{event.description}</div>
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
    <section className="py-24 px-6 bg-base">
      <div className="max-w-5xl mx-auto">
        <RusticHeading label="Dress Code" title={data.mode} />
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rustic-card p-10">
            <p className="rustic-hand text-2xl tracking-[0.2em] text-accent mb-6">Paleta de colores</p>
            <div className="flex flex-wrap gap-5">
              {asArray(data.colors).map((color, i) => (
                <div key={i} className="flex flex-col items-center gap-2 w-20">
                  <div
                    className="w-14 h-14 rounded-full border-4 border-[#f3e9d8] shadow-md"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-xs text-center text-[#5b4a38]">{color.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rustic-card p-10">
            <p className="rustic-hand text-2xl tracking-[0.2em] text-accent mb-6">Por favor evitar</p>
            <ul className="space-y-4">
              {asArray(data.restrictions).map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#5b4a38] leading-7">
                  <span className="text-[#9a5b3c] mt-0.5">✕</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterSection({ data }) {
  return (
    <footer className="rustic-wood rustic-planks py-24 px-6 text-center relative overflow-hidden text-[#f6ecd9]">
      <CornerGreenery className="absolute top-0 left-0 w-36 opacity-90" />
      <CornerGreenery className="absolute top-0 right-0 w-36 opacity-90" flip />
      <div className="relative">
        {data.thankYouMessage && (
          <p className="rustic-hand text-2xl tracking-[0.3em] text-[#e2cfae] mb-6">{data.thankYouMessage}</p>
        )}
        <h2 className="rustic-script text-6xl md:text-8xl leading-tight mb-2">{data.coupleNames}</h2>
        <TwineDivider />
        {data.hashtag && <p className="text-sm text-[#e2cfae] mb-10 tracking-[0.3em]">{data.hashtag}</p>}
        <div className="flex items-center justify-center gap-8 flex-wrap">
          {asArray(data.socialLinks).map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="rustic-hand text-xl tracking-[0.2em] text-[#f6ecd9]/80 hover:text-accent transition-colors duration-300"
            >
              {link.platform}
            </a>
          ))}
        </div>
        <p className="mt-14 rustic-hand text-lg tracking-[0.3em] text-[#e2cfae]/70">Hecho con amor · {data.year}</p>
      </div>
    </footer>
  );
}
