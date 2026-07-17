import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';

// ============================================================
// INVITATION DATA CONTRACT
// GET /invitae/invitation/:slug  →  { metadata, theme, assets, settings, sections }
// POST /admin/content/invitation (admin, JWT) →  saves to Redis
// ============================================================
const API_BASE = import.meta.env.VITE_API_URL;
// When a guestId is present the personalized endpoint is used: it returns the
// same invitation payload plus a `guest` object (name, tickets, rsvpStatus).
async function fetchInvitation(slug, guestId) {
  if (!API_BASE) throw new Error('VITE_API_URL is not defined');
  const path = guestId
    ? `/invitae/invitation/${slug}/guest/${guestId}`
    : `/invitae/invitation/${slug}`;
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// RSVP write — event-scoped by slug on the backend.
// `message` is optional; a blank one is omitted so it never overwrites a
// previously stored message.
async function confirmRsvp({ slug, guestId, attending, message }) {
  if (!API_BASE) throw new Error('VITE_API_URL is not defined');
  const res = await fetch(`${API_BASE}/invitae/confirm`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      slug,
      guestId,
      attending,
      message: message?.trim() || undefined,
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const firstNameOf = (fullName) => (fullName ? fullName.trim().split(/\s+/)[0] : '');

// ── Seed helper (dev-only) ────────────────────────────────────────────────
// Call seedInvitation(token) once from the browser console to persist the
// initial data.  After that the GET endpoint serves live data.
export async function seedInvitation(jwtToken, slug = 'valeria-daniel-2026') {
  const invitation = {
    metadata: { slug, eventType: 'boda', language: 'es' },
    theme: { bgBase: '#f8f5f1', bgCard: '#ffffff', accent: '#c9a96e', text: '#1a1a1a' },
    assets: {
      heroImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop',
      music: null,
    },
    settings: { whatsappNumber: '521234567890', mapsUrl: 'https://maps.google.com', musicAutoplay: false },
    sections: [
      {
        type: 'hero', enabled: true, order: 1,
        data: {
          celebrantNames: 'Valeria & Daniel',
          eventType: 'Boda',
          subtitle: 'Nos Casamos',
          eventDate: 'Sábado, 14 de Noviembre 2026',
          backgroundImage:
            'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop',
        },
      },
      {
        type: 'countdown', enabled: true, order: 2,
        data: {
          targetDate: '2026-11-14T17:00:00',
          labels: { days: 'Días', hours: 'Horas', minutes: 'Minutos', seconds: 'Segundos' },
          finishedMessage: '¡Hoy es el gran día!',
        },
      },
      {
        type: 'story', enabled: true, order: 3,
        data: {
          title: 'Nuestra Historia',
          timelineItems: [
            { year: '2019', title: 'Nuestro Primer Encuentro', text: 'Una conversación inesperada terminó cambiando nuestras vidas para siempre.' },
            { year: '2022', title: 'Aventuras Inolvidables', text: 'Viajes, sueños y momentos especiales nos hicieron crecer juntos.' },
            { year: '2025', title: 'El Sí Más Importante', text: 'Entre lágrimas y felicidad decidimos comenzar esta nueva etapa juntos.' },
          ],
        },
      },
      {
        type: 'parents', enabled: true, order: 4,
        data: {
          title: 'Con la bendición de nuestros padres',
          bride: { mother: 'María Elena García', father: 'Roberto García López' },
          groom: { mother: 'Carmen Sánchez Torres', father: 'Miguel Ángel Torres Ruiz' },
          message: 'Con amor y gratitud celebramos este día junto a nuestras familias.',
        },
      },
      {
        type: 'godparents', enabled: true, order: 5,
        data: {
          title: 'Nuestros Padrinos',
          godparents: [
            { category: 'Ceremonia', names: 'Luis & Patricia Méndez' },
            { category: 'Recepción', names: 'Carlos & Sofía Ramírez' },
            { category: 'Ramo', names: 'Ana López de Vega' },
            { category: 'Música', names: 'Fernando & Diana Castro' },
            { category: 'Pastel', names: 'Javier & Mónica Salinas' },
            { category: 'Viaje de Novios', names: 'Ricardo & Lorena Peña' },
          ],
        },
      },
      {
        type: 'quote', enabled: true, order: 6,
        data: {
          quote: 'El amor no consiste en mirarse el uno al otro, sino en mirar juntos en la misma dirección.',
          author: 'Antoine de Saint-Exupéry',
        },
      },
      {
        type: 'ceremony', enabled: true, order: 7,
        data: {
          place: 'Templo San José de Analco',
          address: 'Av. Analco 1234, Col. Analco, Guadalajara, Jalisco',
          time: '5:00 PM',
          date: 'Sábado 14 de Noviembre, 2026',
          mapsUrl: 'https://maps.google.com',
          image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop',
        },
      },
      {
        type: 'reception', enabled: true, order: 8,
        data: {
          venue: 'Hacienda Los Laureles',
          address: 'Carretera a Chapala km 5.5, Tlajomulco, Jalisco',
          time: '7:00 PM',
          date: 'Sábado 14 de Noviembre, 2026',
          parking: 'Estacionamiento gratuito disponible',
          mapsUrl: 'https://maps.google.com',
          image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop',
        },
      },
      {
        type: 'party', enabled: true, order: 9,
        data: {
          location: 'Hacienda Los Laureles — Salón Principal',
          DJ: 'DJ Marcos & The Band',
          startTime: '10:00 PM',
          endTime: '3:00 AM',
          note: 'After party sorpresa para los más fiesteros',
        },
      },
      {
        type: 'timeline', enabled: true, order: 10,
        data: {
          title: 'Agenda Del Gran Día',
          events: [
            { hour: '4:30 PM', title: 'Recepción de invitados', description: 'Atrio del Templo San José' },
            { hour: '5:00 PM', title: 'Ceremonia religiosa', description: 'Templo San José de Analco' },
            { hour: '6:30 PM', title: 'Cóctel de bienvenida', description: 'Jardines de la Hacienda' },
            { hour: '8:00 PM', title: 'Cena', description: 'Salón Principal — Hacienda Los Laureles' },
            { hour: '10:00 PM', title: 'Baile y fiesta', description: 'DJ Marcos & The Band' },
            { hour: '2:00 AM', title: 'Vals de despedida', description: '¡Hasta el amanecer!' },
          ],
        },
      },
      {
        type: 'dresscode', enabled: true, order: 11,
        data: {
          mode: 'Formal Elegante',
          colors: [
            { name: 'Negro', hex: '#1c1c1c' },
            { name: 'Azul marino', hex: '#1b2a4a' },
            { name: 'Gris', hex: '#8a8a8a' },
            { name: 'Champagne', hex: '#f0deb4' },
            { name: 'Borgoña', hex: '#722f37' },
          ],
          restrictions: ['Evitar color blanco e ivory', 'Sin mezclilla', 'Sin accesorios extravagantes'],
        },
      },
      {
        type: 'gallery', enabled: true, order: 12,
        data: {
          title: 'Nuestros Momentos',
          layout: 'grid',
          images: [
            { src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 1' },
            { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 2' },
            { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 3' },
            { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 4' },
            { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 5' },
            { src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 6' },
          ],
        },
      },
      {
        type: 'video', enabled: true, order: 13,
        data: {
          title: 'Nuestra Historia en Video',
          videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
          poster: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
        },
      },
      {
        type: 'accommodation', enabled: true, order: 14,
        data: {
          title: 'Hospedaje Recomendado',
          hotels: [
            { name: 'Hotel Camino Real Guadalajara', stars: 5, distance: '10 min del venue', phone: '+52 33 1234 5678', address: 'Av. Vallarta 5005, Guadalajara' },
            { name: 'Hampton Inn & Suites', stars: 4, distance: '15 min del venue', phone: '+52 33 8765 4321', address: 'Av. Americas 1600, Guadalajara' },
            { name: 'Holiday Inn Express', stars: 3, distance: '12 min del venue', phone: '+52 33 3456 7890', address: 'Periférico Sur 8510, Guadalajara' },
          ],
          discounts: [
            { hotel: 'Hotel Camino Real', code: 'VALYDANIEL2026', discount: '15% descuento' },
            { hotel: 'Hampton Inn & Suites', code: 'BODA2026', discount: '10% descuento' },
          ],
        },
      },
      {
        type: 'transportation', enabled: true, order: 15,
        data: {
          shuttleInfo: {
            enabled: true,
            departure: 'Hotel Camino Real → Templo — Salida: 4:30 PM',
            return: 'Hacienda → Hotel Camino Real — 1:00 AM y 3:00 AM',
            note: 'Cupo limitado. Regístralo al confirmar asistencia.',
          },
          parking: 'Estacionamiento gratuito con valet parking en la Hacienda',
          uberCode: 'Código VALEDANIEL10 — 10% de descuento en tu viaje',
        },
      },
      {
        type: 'giftregistry', enabled: true, order: 16,
        data: {
          title: 'Mesa de Regalos',
          message: 'Tu presencia es nuestro mejor regalo. Si deseas obsequiarnos algo, estas son nuestras opciones:',
          stores: [
            { name: 'Liverpool', detail: 'Mesa no. 45678901', url: '#' },
            { name: 'Amazon México', detail: 'Lista: ValeydanielBoda2026', url: '#' },
          ],
          bankAccount: {
            bank: 'BBVA',
            clabe: '012 180 0123456789 01',
            beneficiary: 'Valeria García Torres',
            note: 'Lluvia de sobres — transferencia electrónica',
          },
        },
      },
      {
        type: 'rsvp', enabled: true, order: 17,
        data: {
          enabled: true,
          deadline: '1 de Octubre, 2026',
          maxGuests: 2,
          whatsappNumber: '521234567890',
          message: 'Nos encantaría compartir este momento contigo. Por favor confirma tu asistencia.',
        },
      },
      {
        type: 'faq', enabled: true, order: 18,
        data: {
          title: 'Preguntas Frecuentes',
          questions: [
            { q: '¿El evento es para niños?', a: 'Por el tipo de celebración, el evento es exclusivamente para adultos. ¡Agradecemos tu comprensión!' },
            { q: '¿Habrá servicio de shuttle?', a: 'Sí, contaremos con shuttle desde el Hotel Camino Real. El cupo es limitado, regístralo al confirmar asistencia.' },
            { q: '¿Puedo tomar fotos durante la ceremonia?', a: 'Pedimos un "unplugged ceremony". Por favor apaga tu celular durante la ceremonia. ¡Habrá fotógrafo profesional!' },
            { q: '¿Hay opciones de menú especiales?', a: 'Contamos con opciones vegetarianas y sin gluten. Indícanos tu preferencia al confirmar asistencia.' },
            { q: '¿Cuándo debo confirmar?', a: 'Antes del 1 de Octubre de 2026. Puedes hacerlo a través del formulario o por WhatsApp.' },
          ],
        },
      },
      {
        type: 'socialwall', enabled: true, order: 19,
        data: {
          hashtag: '#ValeriaYDaniel2026',
          message: 'Comparte tus momentos con nosotros usando nuestro hashtag oficial',
          instagramHandle: '@valeriaydaniel2026',
          instagramFeed: [],
        },
      },
      {
        type: 'footer', enabled: true, order: 20,
        data: {
          hashtag: '#ValeriaYDaniel2026',
          thankYouMessage: 'Gracias por ser parte de nuestra historia',
          coupleNames: 'Valeria & Daniel',
          year: '2026',
          socialLinks: [
            { platform: 'Instagram', url: '#' },
            { platform: 'WhatsApp', url: 'https://wa.me/521234567890' },
            { platform: 'Contacto', url: 'mailto:boda@valeriaydaniel.com' },
          ],
        },
      },
    ],
  };
  const res = await fetch(`${API_BASE}/admin/content/invitation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${jwtToken}` },
    body: JSON.stringify(invitation),
  });
  if (!res.ok) throw new Error(`Seed failed: HTTP ${res.status}`);
  return res.json();
}

// ============================================================
// SHARED UI HELPERS
// ============================================================

function SectionLabel({ text, light = false }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <div className="h-px w-8 bg-gold/40" />
      <p className={`uppercase tracking-[0.4em] text-[10px] font-light ${light ? 'text-gold/80' : 'text-gold'}`}>
        {text}
      </p>
      <div className="h-px w-8 bg-gold/40" />
    </div>
  );
}

function SectionTitle({ children, light = false, center = true }) {
  return (
    <h2 className={`text-4xl md:text-5xl font-serif leading-tight mb-12 ${center ? 'text-center' : ''} ${light ? 'text-white' : 'text-neutral-800'}`}>
      {children}
    </h2>
  );
}

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-10">
      <div className="h-px w-14 bg-gold/25" />
      <div className="w-1.5 h-1.5 rotate-45 bg-gold/50" />
      <div className="h-px w-14 bg-gold/25" />
    </div>
  );
}

function GoldBadge({ children }) {
  return (
    <span className="inline-block border border-gold/40 text-gold text-[9px] uppercase tracking-[0.3em] px-3 py-1 rounded-full font-light">
      {children}
    </span>
  );
}

// ============================================================
// SECTION: HERO
// ============================================================
function HeroSection({ data, guest }) {
  const firstName = firstNameOf(guest?.name);
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url('${data.backgroundImage}')` }}
      />
      {/* Gradient overlay — dark at bottom for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/45 to-black/80" />

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-3xl w-full animate-fade-up">
        {firstName && (
          <p className="text-gold/90 font-serif italic text-lg md:text-xl mb-5">
            Con especial cariño para {firstName}
          </p>
        )}
        <p className="uppercase tracking-[0.7em] text-[9px] mb-8 text-white/45 font-light">
          {data.subtitle}
        </p>

        {/* Gold ornament */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-10 bg-gold/50" />
          <div className="w-1 h-1 rounded-full bg-gold/70" />
          <div className="h-px w-10 bg-gold/50" />
        </div>

        <h1 className="text-6xl sm:text-7xl md:text-[7.5rem] font-serif leading-[1.02] mb-6 tracking-tight">
          {data.celebrantNames}
        </h1>

        {/* Diamond divider */}
        <div className="flex items-center justify-center gap-5 my-8">
          <div className="h-px w-20 bg-white/20" />
          <div className="w-1.5 h-1.5 rotate-45 bg-gold" />
          <div className="h-px w-20 bg-white/20" />
        </div>

        <p className="text-sm md:text-base text-white/60 tracking-[0.18em] mb-16 font-light">
          {data.eventDate}
        </p>

        <a
          href="#countdown"
          className="inline-flex items-center gap-3 rounded-full border border-white/35 px-10 py-4 text-[10px] uppercase tracking-[0.35em] text-white/70 hover:bg-white hover:text-neutral-900 hover:border-white transition-all duration-500"
        >
          Abrir Invitación
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/30">
        <p className="text-[8px] uppercase tracking-[0.5em]">Scroll</p>
        <div className="w-px h-10 origin-top animate-scroll-line bg-gradient-to-b from-white/40 to-transparent" />
      </div>

      {/* Side vertical text (desktop) */}
      <div className="hidden lg:flex absolute right-8 bottom-1/3 flex-col items-center gap-3">
        <p className="writing-vertical text-[9px] uppercase tracking-[0.4em] text-white/25">
          Noviembre · 2026
        </p>
        <div className="w-px h-12 bg-white/15" />
      </div>
    </section>
  );
}

// ============================================================
// SECTION: COUNTDOWN
// ============================================================
function CountdownSection({ data }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    function calc() {
      const diff = new Date(data.targetDate) - new Date();
      if (diff <= 0) { setFinished(true); return; }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    }
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [data.targetDate]);

  if (finished) {
    return (
      <section id="countdown" className="py-24 px-6 bg-white text-center">
        <h2 className="text-4xl font-serif text-gold">{data.finishedMessage}</h2>
      </section>
    );
  }

  const entries = [
    [timeLeft.days, data.labels.days],
    [timeLeft.hours, data.labels.hours],
    [timeLeft.minutes, data.labels.minutes],
    [timeLeft.seconds, data.labels.seconds],
  ];

  return (
    <section id="countdown" className="py-24 px-6 bg-white border-y border-neutral-100">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Falta Muy Poco" />
        <SectionTitle>Cuenta Regresiva</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {entries.map(([value, label]) => (
            <div
              key={label}
              className="rounded-3xl bg-[#f8f5f1] p-8 border-t-2 border-gold/30 shadow-sm group hover:border-gold/70 transition-colors duration-300"
            >
              <div className="text-5xl md:text-6xl font-serif text-gold mb-3 tabular-nums tracking-tight">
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

// ============================================================
// SECTION: STORY
// ============================================================
function StorySection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#f8f5f1]">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text={data.title} />
        <SectionTitle>
          Cada historia de amor es hermosa,
          <br />
          <span className="italic font-light">pero la nuestra es nuestra favorita.</span>
        </SectionTitle>

        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-[119px] top-4 bottom-4 w-px bg-gold/20" />

          <div className="space-y-12 text-left">
            {data.timelineItems.map((item, i) => (
              <div
                key={item.year}
                className="grid md:grid-cols-[120px_1fr] gap-8 items-start"
              >
                {/* Year with gold dot */}
                <div className="flex md:flex-col md:items-end items-center gap-4">
                  <div className="text-3xl font-serif text-gold/70 leading-none">{item.year}</div>
                  <div className="hidden md:block w-3 h-3 rounded-full border-2 border-gold bg-[#f8f5f1] -mr-[6.5px] mt-2" />
                </div>
                {/* Content */}
                <div className="pl-0 md:pl-8 border-l-0 md:border-l border-transparent">
                  <h3 className="text-2xl font-serif mb-3">{item.title}</h3>
                  <p className="text-neutral-500 leading-8">{item.text}</p>
                  {i < data.timelineItems.length - 1 && (
                    <div className="mt-6 w-8 h-px bg-gold/20 md:hidden" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: PARENTS
// ============================================================
function ParentsSection({ data }) {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Familias" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {[
            { label: 'Novia', family: data.bride },
            { label: 'Novio', family: data.groom },
          ].map(({ label, family }) => (
            <div
              key={label}
              className="rounded-3xl bg-[#f8f5f1] p-10 border border-neutral-100 relative overflow-hidden group"
            >
              {/* Gold corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-gold/20 rounded-bl-none rounded-tr-3xl rounded-br-none rounded-tl-none" />

              <GoldBadge>{label}</GoldBadge>
              <div className="mt-8 space-y-6">
                {[['Madre', family.mother], ['Padre', family.father]].map(([role, name]) => (
                  <div key={role} className="border-b border-neutral-200 pb-5 last:border-0 last:pb-0">
                    <p className="text-[9px] text-gold uppercase tracking-[0.35em] mb-2">{role}</p>
                    <p className="text-xl font-serif">{name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <GoldDivider />
        <p className="text-neutral-500 leading-9 italic text-lg font-serif max-w-2xl mx-auto">
          "{data.message}"
        </p>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: GODPARENTS
// ============================================================
function GodParentsSection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#f8f5f1]">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Padrinos" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {data.godparents.map((gp) => (
            <div
              key={gp.category}
              className="rounded-3xl bg-white border border-neutral-100 p-8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-6 h-px bg-gold/40 mb-4 group-hover:w-10 transition-all duration-300" />
              <p className="text-[9px] text-gold uppercase tracking-[0.35em] mb-3">{gp.category}</p>
              <p className="text-xl font-serif text-neutral-800">{gp.names}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: QUOTE
// ============================================================
function QuoteSection({ data }) {
  return (
    <section className="py-28 px-6 bg-[#111010] text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #c9a96e 0%, transparent 60%)' }}
      />
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle at 75% 50%, #c9a96e 0%, transparent 60%)' }}
      />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="text-8xl font-serif text-gold/15 leading-none select-none mb-2">"</div>
        <blockquote className="text-2xl md:text-3xl font-serif italic leading-relaxed text-white/85 mb-10">
          {data.quote}
        </blockquote>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-12 bg-gold/30" />
          <div className="w-1 h-1 rotate-45 bg-gold/50" />
          <div className="h-px w-12 bg-gold/30" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/35 font-light">— {data.author}</p>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: EVENT INFO (Ceremony + Reception + Party)
// ============================================================
function EventInfoSection({ ceremonyData, receptionData, partyData }) {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel text="Información Del Evento" />
          <SectionTitle>Acompáñanos En Este Día Especial</SectionTitle>
        </div>

        {/* Ceremony + Reception */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {[
            { label: 'Ceremonia', d: ceremonyData, name: d => d.place, extra: d => d.address },
            { label: 'Recepción', d: receptionData, name: d => d.venue, extra: d => d.parking },
          ].map(({ label, d, name, extra }) => (
            <div
              key={label}
              className="rounded-[32px] overflow-hidden bg-[#f8f5f1] border border-neutral-100 shadow-sm group"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={d.image}
                  alt={label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-5 left-6">
                  <GoldBadge>{label}</GoldBadge>
                </div>
              </div>
              <div className="p-10">
                <h3 className="text-3xl font-serif mb-4">{name(d)}</h3>
                <div className="space-y-2 mb-8">
                  <p className="flex items-center gap-2 text-sm text-neutral-600">
                    <span className="text-gold text-xs">◆</span>
                    {d.date} · {d.time}
                  </p>
                  <p className="flex items-center gap-2 text-sm text-neutral-500">
                    <span className="text-gold/40 text-xs">◆</span>
                    {extra(d)}
                  </p>
                </div>
                <a
                  href={d.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white text-xs uppercase tracking-[0.2em] px-7 py-3.5 hover:bg-gold hover:text-neutral-900 transition-all duration-300"
                >
                  Ver Ubicación
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Party — full width dark card */}
        <div className="rounded-[32px] bg-neutral-900 text-white p-10 md:p-14 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gold/5 -translate-y-1/2 translate-x-1/3 blur-3xl" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-10 items-center">
            <div>
              <GoldBadge>Fiesta</GoldBadge>
              <h3 className="text-3xl md:text-4xl font-serif mt-5 mb-8">¡A Bailar Toda La Noche!</h3>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  ['Lugar', partyData.location],
                  ['DJ / Música', partyData.DJ],
                  ['Horario', `${partyData.startTime} — ${partyData.endTime}`],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-[9px] text-gold/70 uppercase tracking-[0.35em] mb-2">{label}</p>
                    <p className="text-sm text-white/80 leading-6">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            {partyData.note && (
              <div className="border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-12 md:max-w-[180px]">
                <p className="text-white/35 italic text-sm leading-7">{partyData.note}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: TIMELINE
// ============================================================
function TimelineSection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#f8f5f1]">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Itinerario" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="space-y-3 text-left">
          {data.events.map((event, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 rounded-3xl bg-white border border-neutral-100 px-8 py-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group border-l-4 border-l-gold/30 hover:border-l-gold/70"
            >
              <div className="text-lg font-serif text-gold sm:min-w-[90px]">{event.hour}</div>
              <div className="w-px h-8 bg-neutral-200 hidden sm:block" />
              <div>
                <div className="font-medium text-neutral-800 group-hover:text-neutral-900">{event.title}</div>
                <div className="text-neutral-400 text-sm mt-0.5">{event.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: DRESSCODE
// ============================================================
function DressCodeSection({ data }) {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Dress Code" />
        <SectionTitle>{data.mode}</SectionTitle>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Color palette */}
          <div className="rounded-3xl bg-[#f8f5f1] p-10 border border-neutral-100">
            <p className="text-[9px] text-gold uppercase tracking-[0.4em] mb-8">Paleta de Colores</p>
            <div className="space-y-3">
              {data.colors.map((color) => (
                <div
                  key={color.name}
                  className="flex items-center gap-4 rounded-2xl bg-white border border-neutral-100 px-5 py-4 hover:border-gold/30 transition-colors duration-200"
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
          {/* Restrictions */}
          <div className="rounded-3xl bg-[#f8f5f1] p-10 border border-neutral-100">
            <p className="text-[9px] text-gold uppercase tracking-[0.4em] mb-8">Por favor evitar</p>
            <div className="space-y-5">
              {data.restrictions.map((r) => (
                <div key={r} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-400 text-xs leading-none">✕</span>
                  </div>
                  <p className="text-sm text-neutral-600 leading-7">{r}</p>
                </div>
              ))}
              <GoldDivider />
              <p className="text-sm text-neutral-500 italic leading-7 text-center">
                ¡Gracias por ayudarnos a mantener la estética del evento!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: GALLERY
// ============================================================
function GallerySection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#f8f5f1]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel text="Galería" />
          <SectionTitle>{data.title}</SectionTitle>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {data.images.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-[24px] ${index === 0 ? 'md:row-span-2' : ''}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${index === 0 ? 'h-52 md:h-full' : 'h-52 md:h-64'}`}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
                <div className="w-6 h-px bg-gold/80" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: VIDEO
// ============================================================
function VideoSection({ data }) {
  return (
    <section className="py-24 px-6 bg-white">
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

// ============================================================
// SECTION: ACCOMMODATION
// ============================================================
function AccommodationSection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#f8f5f1]">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Hospedaje" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {data.hotels.map((hotel) => (
            <div
              key={hotel.name}
              className="rounded-3xl bg-white border border-neutral-100 p-8 shadow-sm text-left hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="flex items-center gap-0.5 mb-5">
                {Array.from({ length: hotel.stars }).map((_, i) => (
                  <span key={i} className="text-gold text-sm">★</span>
                ))}
              </div>
              <h3 className="text-xl font-serif mb-3 leading-tight">{hotel.name}</h3>
              <p className="text-neutral-400 text-xs mb-1 leading-5">{hotel.address}</p>
              <p className="text-gold/80 text-xs mb-5">{hotel.distance}</p>
              <div className="w-full h-px bg-neutral-100 mb-5" />
              <a href={`tel:${hotel.phone}`} className="text-xs font-medium text-neutral-600 hover:text-gold transition-colors">
                {hotel.phone}
              </a>
            </div>
          ))}
        </div>

        {/* Discount codes */}
        {data.discounts.length > 0 && (
          <div className="rounded-3xl bg-white border border-gold/20 p-8 md:p-10 shadow-sm">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-px w-8 bg-gold/30" />
              <p className="text-[9px] text-gold uppercase tracking-[0.4em]">Códigos de Descuento Exclusivos</p>
              <div className="h-px w-8 bg-gold/30" />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {data.discounts.map((d) => (
                <div key={d.hotel} className="bg-[#f8f5f1] rounded-2xl p-6 text-left border border-neutral-100">
                  <p className="font-serif text-lg mb-1">{d.hotel}</p>
                  <p className="text-neutral-400 text-xs mb-4">{d.discount}</p>
                  <code className="inline-block bg-gold/10 text-gold-dark border border-gold/20 px-4 py-2 rounded-xl text-xs font-mono tracking-wider">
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

// ============================================================
// SECTION: TRANSPORTATION
// ============================================================
function TransportationSection({ data }) {
  const cards = [
    data.shuttleInfo?.enabled && { icon: '🚌', label: 'Shuttle', lines: [data.shuttleInfo.departure, data.shuttleInfo.return], note: data.shuttleInfo.note },
    { icon: '🚗', label: 'Estacionamiento', lines: [data.parking] },
    { icon: '📱', label: 'Uber / Taxi', lines: [data.uberCode] },
  ].filter(Boolean);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Transporte" />
        <SectionTitle>Cómo Llegar</SectionTitle>
        <div className="grid md:grid-cols-3 gap-5">
          {cards.map((card) => (
            <div
              key={card.label}
              className="rounded-3xl bg-[#f8f5f1] p-8 border border-neutral-100 text-left hover:border-gold/20 transition-colors duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-100 flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:border-gold/20 transition-colors">
                {card.icon}
              </div>
              <p className="text-[9px] text-gold uppercase tracking-[0.35em] mb-4">{card.label}</p>
              <div className="space-y-2">
                {card.lines.map((line, i) => (
                  <p key={i} className="text-sm text-neutral-600 leading-6">{line}</p>
                ))}
                {card.note && (
                  <p className="text-xs text-neutral-400 italic mt-3 pt-3 border-t border-neutral-200">
                    {card.note}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: GIFT REGISTRY
// ============================================================
function GiftRegistrySection({ data }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(data.bankAccount.clabe);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24 px-6 bg-[#f8f5f1]">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Mesa de Regalos" />
        <SectionTitle>{data.title}</SectionTitle>
        <p className="text-neutral-500 leading-8 mb-14 max-w-2xl mx-auto">{data.message}</p>
        <div className="grid md:grid-cols-3 gap-5">
          {data.stores.map((store) => (
            <div
              key={store.name}
              className="rounded-3xl border border-neutral-200 bg-white p-10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-6 h-px bg-gold/40 mb-6 group-hover:w-12 transition-all duration-300" />
              <h3 className="text-2xl font-serif mb-2">{store.name}</h3>
              <p className="text-neutral-400 text-sm mb-8">{store.detail}</p>
              <a
                href={store.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-full border border-neutral-800 px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300"
              >
                Ver Mesa
              </a>
            </div>
          ))}

          {/* Bank transfer */}
          <div className="rounded-3xl border border-gold/25 bg-white p-10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="w-6 h-px bg-gold/40 mb-6 group-hover:w-12 transition-all duration-300" />
            <h3 className="text-2xl font-serif mb-2">{data.bankAccount.bank}</h3>
            <p className="text-neutral-400 text-sm mb-1">{data.bankAccount.note}</p>
            <p className="text-xs text-neutral-300 font-mono mb-1 mt-4">{data.bankAccount.clabe}</p>
            <p className="text-xs text-neutral-400 mb-8">{data.bankAccount.beneficiary}</p>
            <button
              onClick={handleCopy}
              className={`inline-block rounded-full px-6 py-3 text-xs uppercase tracking-[0.2em] transition-all duration-300 border ${copied
                ? 'bg-gold border-gold text-white'
                : 'border-neutral-800 hover:bg-neutral-900 hover:text-white hover:border-neutral-900'
                }`}
            >
              {copied ? '¡Copiado!' : 'Copiar CLABE'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: RSVP
// ============================================================
function RSVPSection({ data, guest, slug }) {
  const canConfirm = Boolean(guest?.id && slug);
  const maxGuests = guest?.tickets ?? data.maxGuests;
  const alreadyAnswered =
    guest?.rsvpStatus === 'ACCEPTED' || guest?.rsvpStatus === 'DECLINED';

  const [form, setForm] = useState({
    attending: guest?.rsvpStatus === 'DECLINED' ? 'no' : 'yes',
    // Default to the guest's assigned tickets; they can lower it but not exceed it.
    guests: String(maxGuests ?? 1),
    dietary: '',
  });
  // idle | sending | done | error
  const [status, setStatus] = useState(alreadyAnswered ? 'done' : 'idle');
  const [errorMsg, setErrorMsg] = useState('');
  const firstName = firstNameOf(guest?.name);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canConfirm) {
      // Preview mode (no guest in the link): keep the local success state.
      setStatus('done');
      return;
    }
    setStatus('sending');
    setErrorMsg('');
    try {
      await confirmRsvp({
        slug,
        guestId: guest.id,
        attending: form.attending === 'yes',
        message: form.dietary,
      });
      setStatus('done');
    } catch {
      setErrorMsg('No pudimos registrar tu confirmación. Intenta de nuevo.');
      setStatus('error');
    }
  };

  if (status === 'done') {
    const declined = form.attending === 'no';
    return (
      <section className="py-24 px-6 bg-[#0e0d0d] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center mx-auto mb-8 text-2xl">
            {declined ? '♡' : '✓'}
          </div>
          <h2 className="text-4xl font-serif mb-4">
            {declined ? 'Gracias por avisarnos' : '¡Gracias por confirmar!'}
          </h2>
          <GoldDivider />
          <p className="text-white/50 leading-8">
            {declined
              ? `Lamentamos que no puedas acompañarnos${firstName ? `, ${firstName}` : ''}. Te tendremos presente.`
              : `Estamos muy felices de saber que estarás con nosotros${firstName ? `, ${firstName}` : ''}.`}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 bg-[#0e0d0d] text-white relative overflow-hidden">
      {/* Subtle gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative max-w-3xl mx-auto text-center">
        <SectionLabel text="RSVP" light />
        <SectionTitle light>Confirma Tu Asistencia</SectionTitle>
        {firstName && (
          <p className="text-gold/90 font-serif italic text-xl mb-4">
            Hola, {firstName}
          </p>
        )}
        <p className="text-white/50 leading-8 mb-4">{data.message}</p>
        <p className="inline-block border border-gold/25 text-gold text-[9px] uppercase tracking-[0.4em] px-4 py-2 rounded-full mb-12">
          Antes del {data.deadline}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {/* Attending toggle */}
          <div className="grid grid-cols-2 gap-3">
            {[{ value: 'yes', label: '✓  Asistiré' }, { value: 'no', label: '✕  No podré ir' }].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setForm((f) => ({ ...f, attending: opt.value }))}
                className={`rounded-2xl border py-4 text-xs uppercase tracking-[0.2em] transition-all duration-300 ${form.attending === opt.value
                  ? opt.value === 'yes'
                    ? 'bg-gold border-gold text-neutral-900 font-medium'
                    : 'bg-white border-white text-neutral-900'
                  : 'border-white/10 text-white/40 hover:border-white/25'
                  }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {guest?.name ? (
            // Identity is known from the link — show it locked, no free-text name.
            <div className="w-full rounded-2xl bg-white/5 border border-white/10 px-6 py-5 text-white/70 text-sm flex items-center justify-between">
              <span>{guest.name}</span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-gold/60">Tu invitación</span>
            </div>
          ) : (
            <input
              type="text"
              placeholder="Nombre completo"
              value={form.name ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-6 py-5 outline-none focus:border-gold/40 placeholder:text-white/25 text-white text-sm transition-colors"
            />
          )}

          {form.attending === 'yes' && (
            <input
              type="number"
              placeholder={`Boletos que confirmas (máx. ${maxGuests})`}
              min={1}
              max={maxGuests}
              value={form.guests}
              onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-6 py-5 outline-none focus:border-gold/40 placeholder:text-white/25 text-white text-sm transition-colors"
            />
          )}

          <textarea
            placeholder="Restricciones alimenticias o mensaje para los novios"
            rows={4}
            value={form.dietary}
            onChange={(e) => setForm((f) => ({ ...f, dietary: e.target.value }))}
            className="w-full rounded-2xl bg-white/5 border border-white/10 px-6 py-5 outline-none focus:border-gold/40 resize-none placeholder:text-white/25 text-white text-sm transition-colors"
          />

          {status === 'error' && (
            <p className="text-red-300/80 text-xs text-center">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-full bg-gold text-neutral-900 py-5 uppercase tracking-[0.25em] text-xs font-medium hover:bg-gold-light transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? 'Enviando…' : 'Enviar Confirmación'}
          </button>
        </form>

        {data.whatsappNumber && !String(data.whatsappNumber).startsWith('TODO') && (
          <div className="mt-10 pt-10 border-t border-white/8 text-center">
            <p className="text-white/30 text-xs mb-5 uppercase tracking-[0.3em]">
              También por WhatsApp
            </p>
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

// ============================================================
// SECTION: FAQ
// ============================================================
function FAQSection({ data }) {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel text="FAQ" />
          <SectionTitle>{data.title}</SectionTitle>
        </div>
        <div className="space-y-3">
          {data.questions.map((item, i) => (
            <div
              key={i}
              className={`rounded-3xl border overflow-hidden transition-colors duration-300 ${open === i ? 'border-gold/30 shadow-sm' : 'border-neutral-200 hover:border-neutral-300'
                }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-8 py-6 text-left hover:bg-neutral-50/50 transition-colors"
              >
                <span className="font-medium pr-4 text-neutral-800">{item.q}</span>
                <span
                  className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 text-sm transition-all duration-300 ${open === i
                    ? 'border-gold/40 bg-gold/10 text-gold'
                    : 'border-neutral-200 text-neutral-400'
                    }`}
                >
                  {open === i ? '−' : '+'}
                </span>
              </button>
              {open === i && (
                <div className="px-8 pb-7 pt-1">
                  <div className="w-8 h-px bg-gold/30 mb-4" />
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

// ============================================================
// SECTION: SOCIAL WALL
// ============================================================
function SocialWallSection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#f8f5f1]">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Social Wall" />
        <SectionTitle>Comparte El Momento</SectionTitle>
        <p className="text-neutral-500 mb-4 leading-8">{data.message}</p>
        <p className="text-3xl font-serif text-neutral-700 mb-14 italic">{data.hashtag}</p>

        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square rounded-2xl bg-white border border-neutral-200 flex flex-col items-center justify-center gap-2 hover:border-gold/30 hover:shadow-sm transition-all duration-300 group"
            >
              <span className="text-2xl opacity-30 group-hover:opacity-60 transition-opacity">📸</span>
              <p className="text-neutral-300 text-[9px] tracking-wider group-hover:text-gold/60 transition-colors">
                {data.hashtag}
              </p>
            </div>
          ))}
        </div>

        {data.instagramHandle && (
          <p className="mt-10 text-neutral-400 text-sm">
            Síguenos en Instagram:{' '}
            <span className="text-gold font-medium">{data.instagramHandle}</span>
          </p>
        )}
      </div>
    </section>
  );
}

// ============================================================
// SECTION: FOOTER
// ============================================================
function FooterSection({ data }) {
  return (
    <footer className="py-24 px-6 text-center bg-[#f8f5f1] border-t border-neutral-200 relative overflow-hidden">
      {/* Subtle radial gradient */}
      <div
        className="absolute inset-0 opacity-30"
        style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, #c9a96e20 0%, transparent 60%)' }}
      />
      <div className="relative">
        <p className="text-[9px] text-gold uppercase tracking-[0.5em] mb-8">{data.thankYouMessage}</p>

        <h2 className="text-5xl md:text-7xl font-serif text-neutral-800 leading-tight mb-4">
          {data.coupleNames}
        </h2>

        <GoldDivider />

        <p className="text-sm text-neutral-400 mb-12 tracking-[0.3em]">{data.hashtag}</p>

        <div className="flex items-center justify-center gap-8">
          {data.socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.2em] text-neutral-400 hover:text-gold transition-colors duration-300"
            >
              {link.platform}
            </a>
          ))}
        </div>

        <div className="mt-16 flex items-center justify-center gap-4">
          <div className="h-px w-10 bg-gold/20" />
          <p className="text-[9px] text-neutral-300 uppercase tracking-[0.3em]">Hecho con amor · {data.year}</p>
          <div className="h-px w-10 bg-gold/20" />
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// FLOATING ACTIONS
// MusicToggle · WhatsAppButton · MapsShortcut · ScrollTop
// ============================================================
function FloatingActions({ settings }) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => { });
    }
    setMusicOn((prev) => !prev);
  };

  const base = 'w-11 h-11 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 text-sm border';

  return (
    <>
      <audio ref={audioRef} loop>
        {settings.music && <source src={settings.music} />}
      </audio>
      <div className="fixed bottom-6 right-5 z-50 flex flex-col items-center gap-2.5">
        {/* Scroll to top — appears after scrolling */}
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`${base} bg-white border-neutral-200 text-neutral-500 hover:border-gold/40 hover:text-gold`}
            aria-label="Inicio"
          >
            ↑
          </button>
        )}

        {/* Maps shortcut */}
        <a
          href={settings.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className={`${base} bg-white border-neutral-200 text-neutral-500 hover:border-gold/40 hover:text-gold`}
          aria-label="Ver mapa"
        >
          📍
        </a>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${settings.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className={`${base} bg-[#25d366] border-[#25d366] text-white hover:bg-[#1ebe5d] hover:border-[#1ebe5d]`}
          aria-label="WhatsApp"
        >
          💬
        </a>

        {/* Music toggle */}
        <button
          onClick={toggleMusic}
          className={`${base} border transition-all duration-300 ${musicOn
            ? 'bg-gold border-gold text-neutral-900 shadow-gold/30'
            : 'bg-neutral-900 border-neutral-700 text-white hover:bg-gold hover:border-gold hover:text-neutral-900'
            }`}
          aria-label={musicOn ? 'Pausar música' : 'Reproducir música'}
        >
          {musicOn ? '♫' : '♪'}
        </button>
      </div>
    </>
  );
}

// ============================================================
// SECTION REGISTRY
// frontend decides how to render · API provides content
// ============================================================
const sectionRegistry = {
  hero: HeroSection,
  countdown: CountdownSection,
  story: StorySection,
  parents: ParentsSection,
  godparents: GodParentsSection,
  quote: QuoteSection,
  timeline: TimelineSection,
  dresscode: DressCodeSection,
  gallery: GallerySection,
  video: VideoSection,
  accommodation: AccommodationSection,
  transportation: TransportationSection,
  giftregistry: GiftRegistrySection,
  rsvp: RSVPSection,
  faq: FAQSection,
  socialwall: SocialWallSection,
  footer: FooterSection,
};

// ceremony, reception, party are rendered together as EventInfo
const EVENT_INFO_TYPES = new Set(['ceremony', 'reception', 'party']);

// ============================================================
// DYNAMIC RENDERER
// for each section: resolve component by type → render using section.data
// ============================================================
function DynamicSectionRenderer({ sections, settings, guest, slug }) {
  const sorted = [...sections]
    .sort((a, b) => a.order - b.order)
    .filter((s) => s.enabled);

  const rendered = [];
  let eventInfoRendered = false;

  for (const section of sorted) {
    if (EVENT_INFO_TYPES.has(section.type)) {
      if (!eventInfoRendered) {
        const get = (type) => sections.find((s) => s.type === type)?.data;
        rendered.push(
          <EventInfoSection
            key="eventinfo"
            ceremonyData={get('ceremony')}
            receptionData={get('reception')}
            partyData={get('party')}
          />
        );
        eventInfoRendered = true;
      }
      continue;
    }

    const Component = sectionRegistry[section.type];
    if (!Component) continue;

    rendered.push(
      <Component
        key={section.type}
        data={section.data}
        settings={settings}
        guest={guest}
        slug={slug}
      />
    );
  }

  return <>{rendered}</>;
}

// ============================================================
// MAIN EXPORT
// slug — read from URL path segment or passed as prop
// ============================================================
export default function WeddingInvitationTemplate({ slug, guestId }) {
  const { data: invitation, isPending, error } = useQuery({
    queryKey: ['invitation', slug, guestId],
    queryFn: () => fetchInvitation(slug, guestId),
  });

  if (isPending) {
    return (
      <div className="min-h-screen bg-[#f8f5f1] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-neutral-400">
          <div className="w-8 h-8 border-2 border-neutral-300 border-t-[#c9a96e] rounded-full animate-spin" />
          <p className="text-xs uppercase tracking-[0.3em]">Cargando invitación…</p>
        </div>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen bg-[#f8f5f1] flex items-center justify-center">
        <p className="text-neutral-400 text-sm">No se encontró la invitación.</p>
      </div>
    );
  }

  const { sections, settings, guest } = invitation;

  return (
    <div className="bg-[#f8f5f1] text-neutral-800 overflow-x-hidden">
      <main>
        <DynamicSectionRenderer
          sections={sections}
          settings={settings}
          guest={guest}
          slug={slug}
        />
      </main>
      <FloatingActions settings={settings} />
    </div>
  );
}
