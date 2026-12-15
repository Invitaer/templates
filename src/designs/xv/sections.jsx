import { asArray } from '../../core/text.js';
import GuestGreeting from '../shared/GuestGreeting.jsx';
import { EventCard } from '../shared/sections.jsx';
import { Badge, Divider, MapsLink, SectionLabel, SectionTitle } from '../shared/ui.jsx';

export function HeroSection({ data, guest, assets }) {
  const background = data.backgroundImage || assets?.heroImage;
  const corners = [
    'top-6 left-6 border-t border-l',
    'top-6 right-6 border-t border-r',
    'bottom-6 left-6 border-b border-l',
    'bottom-6 right-6 border-b border-r',
  ];
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-16 overflow-hidden bg-neutral-900">
      {background && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url('${background}')` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/85" />
      {corners.map((c) => (
        <div key={c} className={`absolute w-14 h-14 border-white/20 ${c}`} />
      ))}

      <div className="relative z-10 text-center text-white max-w-3xl w-full animate-fade-up">
        <GuestGreeting guest={guest} />
        <p className="uppercase tracking-[0.7em] text-[9px] mb-6 text-white/50 font-light">{data.subtitle}</p>

        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-8 bg-accent-60" />
          <span className="text-accent text-xs">✦</span>
          <div className="h-px w-8 bg-accent-60" />
        </div>

        <p className="text-accent text-xs md:text-sm uppercase tracking-[0.5em] mb-4 font-light">{data.eventType}</p>

        <h1 className="text-5xl sm:text-6xl md:text-[6.5rem] font-serif leading-[1.02] mb-6 tracking-tight">
          {data.celebrantNames}
        </h1>

        <div className="flex items-center justify-center gap-5 my-8">
          <div className="h-px w-20 bg-white/20" />
          <div className="w-1.5 h-1.5 rotate-45 bg-accent" />
          <div className="h-px w-20 bg-white/20" />
        </div>

        <p className="text-sm md:text-base text-white/55 tracking-[0.18em] mb-16 font-light">{data.eventDate}</p>

        <a
          href="#countdown"
          className="inline-flex items-center gap-3 rounded-full border border-white/35 px-10 py-4 text-[10px] uppercase tracking-[0.35em] text-white/70 hover:bg-white hover:text-neutral-900 hover:border-white transition-all duration-500"
        >
          Abrir Invitación
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/30">
        <p className="text-[8px] uppercase tracking-[0.5em]">Scroll</p>
        <div className="w-px h-10 origin-top animate-scroll-line bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}

export function StorySection({ data }) {
  const items = asArray(data.timelineItems);
  return (
    <section className="py-24 px-6 bg-base">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text={data.title} />
        {data.headline && <SectionTitle>{data.headline}</SectionTitle>}
        {data.intro && (
          <p className="text-neutral-500 text-base md:text-lg font-light leading-relaxed mb-12 max-w-2xl mx-auto">
            {data.intro}
          </p>
        )}
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-accent-20 -translate-x-1/2 hidden md:block" />
          <div className="space-y-10">
            {items.map((item, i) => (
              <div
                key={i}
                className={`relative flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-12`}
              >
                <div className={`flex-1 text-center ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <span className="block text-[10px] uppercase tracking-[0.4em] text-accent mb-2">{item.year}</span>
                  <h3 className="text-xl font-serif text-ink mb-2">{item.title}</h3>
                  <p className="text-neutral-500 text-sm font-light leading-relaxed">{item.text}</p>
                </div>
                <div className="hidden md:flex w-10 h-10 rounded-full border-2 border-accent-40 bg-card items-center justify-center shrink-0 shadow-sm">
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-60" />
                </div>
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ParentsSection({ data }) {
  const people = [
    { label: 'Mamá', person: data.mother },
    { label: 'Papá', person: data.father },
  ];
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Mis Padres" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {people.map(({ label, person }) => (
            <div key={label} className="rounded-3xl border border-accent-20 bg-base p-10 text-center shadow-sm">
              <div className="w-14 h-14 rounded-full bg-accent-10 flex items-center justify-center mx-auto mb-6">
                <span className="text-accent text-xl">♡</span>
              </div>
              <Badge>{label}</Badge>
              <h3 className="text-xl font-serif text-ink mt-4 mb-3">{person?.name}</h3>
              {person?.message && (
                <p className="text-neutral-400 text-sm font-light italic leading-relaxed">"{person.message}"</p>
              )}
            </div>
          ))}
        </div>
        {data.message && <p className="text-neutral-400 text-sm font-light italic max-w-xl mx-auto">{data.message}</p>}
      </div>
    </section>
  );
}

export function CeremonySection({ data }) {
  return (
    <section className="pt-16 pb-6 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <EventCard
          badge={data.label || 'Ceremonia'}
          title={data.place}
          lines={[`${data.date} · ${data.time}`, data.address, data.note]}
          image={data.image}
          mapsLink={<MapsLink href={data.mapsUrl} />}
        />
      </div>
    </section>
  );
}

export function ReceptionSection({ data }) {
  return (
    <section className="pt-6 pb-16 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <EventCard
          badge={data.label || 'Recepción'}
          title={data.venue}
          lines={[`${data.date} · ${data.time}`, data.address, data.parking]}
          image={data.image}
          mapsLink={<MapsLink href={data.mapsUrl} />}
          flip
        />
      </div>
    </section>
  );
}

function CourtColumn({ title, people }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-accent-20" />
        <span className="text-[9px] uppercase tracking-[0.4em] text-accent">{title}</span>
        <div className="h-px flex-1 bg-accent-20" />
      </div>
      <div className="space-y-3">
        {people.map((p, i) => (
          <div
            key={i}
            className="flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-base border border-accent-10 hover:border-accent-30 transition-colors text-left"
          >
            <div className="w-7 h-7 rounded-full bg-accent-10 flex items-center justify-center text-accent text-xs shrink-0">
              {i + 1}
            </div>
            <span className="text-ink font-serif text-sm">{p.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CourtSection({ data }) {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Mi Corte" />
        <SectionTitle>{data.title}</SectionTitle>
        {data.waltzSong && (
          <p className="text-neutral-400 text-sm font-light mb-10">
            Vals: <span className="italic text-accent">{data.waltzSong}</span>
          </p>
        )}
        <div className="grid md:grid-cols-2 gap-10">
          <CourtColumn title="Damas de Honor" people={asArray(data.damas)} />
          <CourtColumn title="Chambelanes" people={asArray(data.chambelanes)} />
        </div>
      </div>
    </section>
  );
}

export function FooterSection({ data }) {
  return (
    <footer className="bg-neutral-900 text-white py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <Divider ornament="✦" />
        <h2 className="text-4xl md:text-5xl font-serif mb-2 text-white/90">{data.coupleNames}</h2>
        <p className="text-[9px] uppercase tracking-[0.5em] text-white/30 mb-10">
          {data.hashtag} · {data.year}
        </p>
        {data.thankYouMessage && (
          <p className="text-white/50 text-sm font-light italic mb-12 max-w-sm mx-auto">{data.thankYouMessage}</p>
        )}
        <div className="flex items-center justify-center gap-6 flex-wrap mb-12">
          {asArray(data.socialLinks).map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-[9px] uppercase tracking-[0.35em] text-white/30 hover:text-accent transition-colors duration-300"
            >
              {link.platform}
            </a>
          ))}
        </div>
        <div className="h-px bg-white/5 mb-8" />
        <p className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Hecho con amor · Invitae · {data.year}</p>
      </div>
    </footer>
  );
}
