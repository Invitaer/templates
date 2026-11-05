import { asArray } from '../../core/text.js';
import GuestGreeting from '../shared/GuestGreeting.jsx';
import { EventCard } from '../shared/sections.jsx';
import { Badge, Divider, MapsLink, SectionLabel, SectionTitle } from '../shared/ui.jsx';

export function HeroSection({ data, guest, assets }) {
  const background = data.backgroundImage || assets?.heroImage;
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-16 overflow-hidden bg-neutral-900">
      {background && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url('${background}')` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/45 to-black/80" />

      <div className="relative z-10 text-center text-white max-w-3xl w-full animate-fade-up">
        <GuestGreeting guest={guest} />
        <p className="uppercase tracking-[0.7em] text-[9px] mb-8 text-white/45 font-light">{data.subtitle}</p>

        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-10 bg-accent-50" />
          <div className="w-1 h-1 rounded-full bg-accent-70" />
          <div className="h-px w-10 bg-accent-50" />
        </div>

        <h1 className="text-6xl sm:text-7xl md:text-[7.5rem] font-serif leading-[1.02] mb-6 tracking-tight">
          {data.celebrantNames}
        </h1>

        <div className="flex items-center justify-center gap-5 my-8">
          <div className="h-px w-20 bg-white/20" />
          <div className="w-1.5 h-1.5 rotate-45 bg-accent" />
          <div className="h-px w-20 bg-white/20" />
        </div>

        <p className="text-sm md:text-base text-white/60 tracking-[0.18em] mb-16 font-light">{data.eventDate}</p>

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

      {data.sideLabel && (
        <div className="hidden lg:flex absolute right-8 bottom-1/3 flex-col items-center gap-3">
          <p className="writing-vertical text-[9px] uppercase tracking-[0.4em] text-white/25">{data.sideLabel}</p>
          <div className="w-px h-12 bg-white/15" />
        </div>
      )}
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
        <div className="relative">
          <div className="hidden md:block absolute left-[119px] top-4 bottom-4 w-px bg-accent-20" />
          <div className="space-y-12 text-left">
            {items.map((item, i) => (
              <div key={i} className="grid md:grid-cols-[120px_1fr] gap-8 items-start">
                <div className="flex md:flex-col md:items-end items-center gap-4">
                  <div className="text-3xl font-serif text-accent-70 leading-none">{item.year}</div>
                  <div className="hidden md:block w-3 h-3 rounded-full border-2 border-accent bg-base -mr-[6.5px] mt-2" />
                </div>
                <div className="pl-0 md:pl-8">
                  <h3 className="text-2xl font-serif mb-3">{item.title}</h3>
                  <p className="text-neutral-500 leading-8">{item.text}</p>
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
        <SectionLabel text="Familias" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {families.map(({ label, family }) => (
            <div key={label} className="rounded-3xl bg-base p-10 border border-neutral-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-accent-20 rounded-tr-3xl" />
              <Badge>{label}</Badge>
              <div className="mt-8 space-y-6">
                {[
                  ['Madre', family?.mother],
                  ['Padre', family?.father],
                ].map(([role, name]) => (
                  <div key={role} className="border-b border-neutral-200 pb-5 last:border-0 last:pb-0">
                    <p className="text-[9px] text-accent uppercase tracking-[0.35em] mb-2">{role}</p>
                    <p className="text-xl font-serif">{name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        {data.message && (
          <>
            <Divider />
            <p className="text-neutral-500 leading-9 italic text-lg font-serif max-w-2xl mx-auto">"{data.message}"</p>
          </>
        )}
      </div>
    </section>
  );
}

export function CeremonySection({ data }) {
  return (
    <section className="pt-16 pb-6 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <EventCard
          badge="Ceremonia"
          title={data.place}
          lines={[`${data.date} · ${data.time}`, data.address]}
          image={data.image}
          mapsLink={<MapsLink href={data.mapsUrl} />}
        />
      </div>
    </section>
  );
}

export function ReceptionSection({ data }) {
  return (
    <section className="py-6 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <EventCard
          badge="Recepción"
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

export function PartySection({ data }) {
  const details = [
    ['Lugar', data.location],
    ['DJ / Música', data.DJ],
    ['Horario', [data.startTime, data.endTime].filter(Boolean).join(' — ')],
  ];
  return (
    <section className="pt-6 pb-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-[32px] bg-neutral-900 text-white p-10 md:p-14 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-accent-10 -translate-y-1/2 translate-x-1/3 blur-3xl" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-10 items-center">
            <div>
              <Badge>Fiesta</Badge>
              {data.title && <h3 className="text-3xl md:text-4xl font-serif mt-5 mb-8">{data.title}</h3>}
              <div className="grid sm:grid-cols-3 gap-6">
                {details.map(([label, value]) => (
                  <div key={label}>
                    <p className="text-[9px] text-accent uppercase tracking-[0.35em] mb-2">{label}</p>
                    <p className="text-sm text-white/80 leading-6">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            {data.note && (
              <div className="border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-12 md:max-w-[200px]">
                <p className="text-white/40 italic text-sm leading-7">{data.note}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterSection({ data }) {
  return (
    <footer className="py-24 px-6 text-center bg-base border-t border-neutral-200 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, var(--accent) 0%, transparent 60%)', opacity: 0.12 }}
      />
      <div className="relative">
        <p className="text-[9px] text-accent uppercase tracking-[0.5em] mb-8">{data.thankYouMessage}</p>
        <h2 className="text-5xl md:text-7xl font-serif text-ink leading-tight mb-4">{data.coupleNames}</h2>
        <Divider />
        <p className="text-sm text-neutral-400 mb-12 tracking-[0.3em]">{data.hashtag}</p>
        <div className="flex items-center justify-center gap-8 flex-wrap">
          {asArray(data.socialLinks).map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.2em] text-neutral-400 hover:text-accent transition-colors duration-300"
            >
              {link.platform}
            </a>
          ))}
        </div>
        <div className="mt-16 flex items-center justify-center gap-4">
          <div className="h-px w-10 bg-accent-20" />
          <p className="text-[9px] text-neutral-400 uppercase tracking-[0.3em]">Hecho con amor · {data.year}</p>
          <div className="h-px w-10 bg-accent-20" />
        </div>
      </div>
    </footer>
  );
}
