import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';

// ============================================================
// INVITATION DATA CONTRACT
// GET /invitae/invitation/:slug  →  { metadata, theme, assets, settings, sections }
// POST /admin/content/invitation (admin, JWT) →  saves to Redis
// ============================================================
const API_BASE = import.meta.env.VITE_API_URL;

async function fetchInvitation(slug) {
  if (!API_BASE) throw new Error('VITE_API_URL is not defined');
  const res = await fetch(`${API_BASE}/invitae/invitation/${slug}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// ── Seed helper (dev-only) ────────────────────────────────────────────────
// Call seedInvitation(token) once from the browser console to persist the
// initial data. After that the GET endpoint serves live data.
export async function seedInvitation(jwtToken, slug = 'sofia-xv-2026') {
  const invitation = {
    metadata: { slug: 'sofia-xv-2026', eventType: 'xv-años', language: 'es' },
    theme: { bgBase: '#fdf8f9', bgCard: '#ffffff', accent: '#d4899a', text: '#1a1a1a' },
    assets: {
      heroImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1600&auto=format&fit=crop',
      music: null,
    },
    settings: { whatsappNumber: '521234567890', mapsUrl: 'https://maps.google.com', musicAutoplay: false },
    sections: [
      {
        type: 'hero', enabled: true, order: 1,
        data: {
          celebrantName: 'Sofía Valentina',
          surname: 'Ramírez Herrera',
          eventType: 'XV Años',
          subtitle: 'Mis Quince Años',
          eventDate: 'Sábado, 21 de Noviembre 2026',
          backgroundImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1600&auto=format&fit=crop',
        },
      },
      {
        type: 'countdown', enabled: true, order: 2,
        data: {
          targetDate: '2026-11-21T18:00:00',
          labels: { days: 'Días', hours: 'Horas', minutes: 'Minutos', seconds: 'Segundos' },
          finishedMessage: '¡Hoy es mi gran día!',
        },
      },
      {
        type: 'story', enabled: true, order: 3,
        data: {
          title: 'Mi Historia',
          intro: 'Quince años de sonrisas, sueños y momentos que han construido quien soy hoy.',
          timelineItems: [
            { year: '2011', title: 'Mis Primeros Pasos', text: 'Con curiosidad y alegría comencé a descubrir el mundo que me rodeaba.' },
            { year: '2016', title: 'Una Niña Soñadora', text: 'La danza, la música y los libros se convirtieron en mis grandes pasiones.' },
            { year: '2020', title: 'Creciendo Fuerte', text: 'Aprendí que los obstáculos son escalones disfrazados hacia los sueños.' },
            { year: '2026', title: 'Quince Años de Magia', text: 'Hoy celebro quién soy y todo lo que está por venir en esta nueva etapa.' },
          ],
        },
      },
      {
        type: 'parents', enabled: true, order: 4,
        data: {
          title: 'Con el amor de mis padres',
          mother: { name: 'Isabel Herrera de Ramírez', message: 'Mi amor eterno, mi princesa para siempre.' },
          father: { name: 'Rodrigo Ramírez Vega', message: 'Mi orgullo, mi inspiración, mi corazón.' },
          message: 'Con inmensa gratitud y amor, celebramos juntos este día tan especial.',
        },
      },
      {
        type: 'godparents', enabled: true, order: 5,
        data: {
          title: 'Mis Padrinos',
          godparents: [
            { category: 'Misa', names: 'Roberto & Lucía Pérez' },
            { category: 'Vestido', names: 'Andrés & Carmen González' },
            { category: 'Corona', names: 'Tía Martha López' },
            { category: 'Vals', names: 'Eduardo & Patricia Sánchez' },
            { category: 'Pastel', names: 'Fernando & Diana Castro' },
            { category: 'Flores', names: 'Alejandro & Mónica Ruiz' },
            { category: 'Música', names: 'Marcos & Adriana Torres' },
            { category: 'Recuerdo', names: 'Héctor & Silvia Medina' },
          ],
        },
      },
      {
        type: 'quote', enabled: true, order: 6,
        data: {
          quote: 'La vida es un regalo y los quince años son el lazo que lo envuelve con toda la magia del mundo.',
          author: 'Anónimo',
        },
      },
      {
        type: 'ceremony', enabled: true, order: 7,
        data: {
          label: 'Misa de XV Años',
          place: 'Parroquia de Nuestra Señora de Guadalupe',
          address: 'Av. Insurgentes Sur 4523, Col. Tlalpan, Ciudad de México',
          time: '5:00 PM',
          date: 'Sábado 21 de Noviembre, 2026',
          mapsUrl: 'https://maps.google.com',
          image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop',
          note: 'Te pedimos llegar con 15 minutos de anticipación.',
        },
      },
      {
        type: 'reception', enabled: true, order: 8,
        data: {
          label: 'Recepción & Festejo',
          venue: 'Salón Real de México',
          address: 'Blvd. Insurgentes 3000, Col. Jardines del Pedregal, CDMX',
          time: '7:00 PM',
          date: 'Sábado 21 de Noviembre, 2026',
          parking: 'Estacionamiento gratuito con valet parking',
          mapsUrl: 'https://maps.google.com',
          image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop',
        },
      },
      {
        type: 'court', enabled: true, order: 9,
        data: {
          title: 'Mi Corte de Honor',
          damas: [
            { name: 'Valentina Gómez', role: 'Dama' },
            { name: 'Daniela Reyes', role: 'Dama' },
            { name: 'Isabella Cruz', role: 'Dama' },
            { name: 'Camila Torres', role: 'Dama' },
            { name: 'Luciana Vega', role: 'Dama' },
            { name: 'Natalia Ramos', role: 'Dama' },
            { name: 'Gabriela Morales', role: 'Dama' },
          ],
          chambelanes: [
            { name: 'Santiago Pérez', role: 'Chambelán' },
            { name: 'Mateo Herrera', role: 'Chambelán' },
            { name: 'Sebastián López', role: 'Chambelán' },
            { name: 'Nicolás Vargas', role: 'Chambelán' },
            { name: 'Andrés Castillo', role: 'Chambelán' },
            { name: 'Diego Navarro', role: 'Chambelán' },
            { name: 'Alejandro Ríos', role: 'Chambelán' },
          ],
          waltzSong: 'Perfect — Ed Sheeran',
        },
      },
      {
        type: 'timeline', enabled: true, order: 10,
        data: {
          title: 'Agenda del Gran Día',
          events: [
            { hour: '4:30 PM', title: 'Recepción de invitados', description: 'Atrio de la Parroquia' },
            { hour: '5:00 PM', title: 'Misa de XV Años', description: 'Parroquia de Nuestra Señora de Guadalupe' },
            { hour: '6:30 PM', title: 'Sesión de fotos', description: 'Jardines exteriores' },
            { hour: '7:00 PM', title: 'Cóctel de bienvenida', description: 'Salón Real de México — Jardín' },
            { hour: '8:00 PM', title: 'Entrada de la festejada', description: '¡El momento más esperado!' },
            { hour: '8:30 PM', title: 'Vals de Honor', description: 'Con mi corte de chambelanes' },
            { hour: '9:00 PM', title: 'Brindis & Cena', description: 'Salón Principal' },
            { hour: '10:30 PM', title: 'Fiesta & Baile', description: 'DJ & Banda en vivo' },
            { hour: '1:00 AM', title: 'Última canción', description: '¡Hasta que la música nos separe!' },
          ],
        },
      },
      {
        type: 'dresscode', enabled: true, order: 11,
        data: {
          mode: 'Formal Elegante',
          colors: [
            { name: 'Rosa palo', hex: '#f2c4ce' },
            { name: 'Piel', hex: '#e8c5a0' },
            { name: 'Blanco perla', hex: '#f5f0eb' },
            { name: 'Lila', hex: '#c8a8d8' },
            { name: 'Champagne', hex: '#f0deb4' },
            { name: 'Plata', hex: '#c0c0c0' },
          ],
          restrictions: ['Evitar el color fucsia (reservado para la festejada)', 'Sin mezclilla ni ropa casual', 'Tacones altos no recomendados (pasto)'],
        },
      },
      {
        type: 'gallery', enabled: true, order: 12,
        data: {
          title: 'Mis Mejores Momentos',
          layout: 'grid',
          images: [
            { src: 'https://images.unsplash.com/photo-1533294455009-a77b7557d2d1?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 1' },
            { src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 2' },
            { src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 3' },
            { src: 'https://images.unsplash.com/photo-1519671282429-b44b4285c89e?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 4' },
            { src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 5' },
            { src: 'https://images.unsplash.com/photo-1506863530036-1efeddceb993?q=80&w=1200&auto=format&fit=crop', alt: 'Momento 6' },
          ],
        },
      },
      {
        type: 'video', enabled: true, order: 13,
        data: {
          title: 'Mi Historia en Video',
          videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
          poster: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop',
        },
      },
      {
        type: 'accommodation', enabled: true, order: 14,
        data: {
          title: 'Hospedaje Recomendado',
          hotels: [
            { name: 'Camino Real Pedregal', stars: 5, distance: '8 min del salón', phone: '+52 55 5424 6900', address: 'Periferico Sur 4580, CDMX' },
            { name: 'Hilton Garden Inn', stars: 4, distance: '12 min del salón', phone: '+52 55 5004 9000', address: 'Blvd. Insurgentes 3000, CDMX' },
            { name: 'City Express Plus', stars: 3, distance: '10 min del salón', phone: '+52 55 6100 0000', address: 'Insurgentes Sur 3579, CDMX' },
          ],
          discounts: [
            { hotel: 'Camino Real Pedregal', code: 'SOFIAXV2026', discount: '15% descuento' },
            { hotel: 'Hilton Garden Inn', code: 'XV2026', discount: '10% descuento' },
          ],
        },
      },
      {
        type: 'transportation', enabled: true, order: 15,
        data: {
          shuttleInfo: {
            enabled: true,
            departure: 'Camino Real → Parroquia — Salida: 4:30 PM',
            return: 'Salón → Camino Real — 1:00 AM y 2:00 AM',
            note: 'Cupo limitado. Regístralo al confirmar asistencia.',
          },
          parking: 'Valet parking gratuito en el Salón Real',
          uberCode: 'Código SOFIA15 — 15% de descuento en tu viaje',
        },
      },
      {
        type: 'giftregistry', enabled: true, order: 16,
        data: {
          title: 'Mesa de Regalos',
          message: 'Tu cariño y presencia son el mejor regalo. Si deseas obsequiarme algo, estas son mis opciones:',
          stores: [
            { name: 'Liverpool', detail: 'Mesa no. 78905634', url: '#' },
            { name: 'Amazon México', detail: 'Lista: SofiaXV2026', url: '#' },
            { name: 'Sears', detail: 'Mesa no. 12345678', url: '#' },
          ],
          bankAccount: {
            bank: 'Santander',
            clabe: '014 180 0987654321 01',
            beneficiary: 'Isabel Herrera de Ramírez',
            note: 'Lluvia de sobres — transferencia electrónica',
          },
        },
      },
      {
        type: 'rsvp', enabled: true, order: 17,
        data: {
          enabled: true,
          deadline: '15 de Octubre, 2026',
          maxGuests: 2,
          whatsappNumber: '521234567890',
          message: 'Me encantaría que formaras parte de este momento tan especial. Por favor confirma tu asistencia.',
        },
      },
      {
        type: 'faq', enabled: true, order: 18,
        data: {
          title: 'Preguntas Frecuentes',
          questions: [
            { q: '¿El festejo es para niños?', a: 'La fiesta es para adultos. Los niños son bienvenidos en la misa, pero la recepción y el baile son exclusivamente para invitados mayores de 15 años.' },
            { q: '¿Habrá servicio de shuttle?', a: 'Sí, desde el Hotel Camino Real. Cupo limitado — regístralo al confirmar asistencia.' },
            { q: '¿Qué color debo evitar?', a: 'Por favor evitar el color fucsia o rosa mexicano intenso, ya que es el color reservado para la festejada.' },
            { q: '¿Hay opciones de menú especiales?', a: 'Contamos con opciones vegetarianas, veganas y sin gluten. Indícanos tu preferencia al confirmar.' },
            { q: '¿Cuándo debo confirmar?', a: 'Antes del 15 de Octubre de 2026 por WhatsApp o a través del formulario de confirmación.' },
            { q: '¿Puedo llevar a alguien más?', a: 'Esta es una celebración con cupo limitado. Los boletos son personales e intransferibles.' },
          ],
        },
      },
      {
        type: 'socialwall', enabled: true, order: 19,
        data: {
          hashtag: '#SofiaXV2026',
          message: 'Comparte tus momentos con el hashtag oficial y serás parte de mi álbum de recuerdos',
          instagramHandle: '@sofiaxv2026',
          instagramFeed: [],
        },
      },
      {
        type: 'footer', enabled: true, order: 20,
        data: {
          hashtag: '#SofiaXV2026',
          thankYouMessage: 'Gracias por celebrar conmigo este momento tan especial',
          celebrantName: 'Sofía Valentina',
          year: '2026',
          socialLinks: [
            { platform: 'Instagram', url: '#' },
            { platform: 'WhatsApp', url: 'https://wa.me/521234567890' },
            { platform: 'Contacto', url: 'mailto:xv@sofiaxv2026.com' },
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
      <div className="h-px w-8 bg-rose/40" />
      <p className={`uppercase tracking-[0.4em] text-[10px] font-light ${light ? 'text-rose/80' : 'text-rose'}`}>
        {text}
      </p>
      <div className="h-px w-8 bg-rose/40" />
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

function RoseDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-10">
      <div className="h-px w-14 bg-rose/25" />
      <div className="w-1.5 h-1.5 rotate-45 bg-rose/50" />
      <div className="h-px w-6 bg-rose/15" />
      <span className="text-rose/40 text-xs">✦</span>
      <div className="h-px w-6 bg-rose/15" />
      <div className="w-1.5 h-1.5 rotate-45 bg-rose/50" />
      <div className="h-px w-14 bg-rose/25" />
    </div>
  );
}

function RoseBadge({ children }) {
  return (
    <span className="inline-block border border-rose/40 text-rose text-[9px] uppercase tracking-[0.3em] px-3 py-1 rounded-full font-light">
      {children}
    </span>
  );
}

// ============================================================
// SECTION: HERO
// ============================================================
function HeroSection({ data }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url('${data.backgroundImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/85" />

      {/* Decorative corner flourishes */}
      <div className="absolute top-6 left-6 w-14 h-14 border-t border-l border-white/20" />
      <div className="absolute top-6 right-6 w-14 h-14 border-t border-r border-white/20" />
      <div className="absolute bottom-6 left-6 w-14 h-14 border-b border-l border-white/20" />
      <div className="absolute bottom-6 right-6 w-14 h-14 border-b border-r border-white/20" />

      <div className="relative z-10 text-center text-white max-w-3xl w-full animate-fade-up">
        <p className="uppercase tracking-[0.7em] text-[9px] mb-6 text-white/50 font-light">
          Con alegría te invitamos a celebrar
        </p>

        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-8 bg-rose/60" />
          <span className="text-rose text-xs">✦</span>
          <div className="h-px w-8 bg-rose/60" />
        </div>

        <p className="text-rose-light text-xs md:text-sm uppercase tracking-[0.5em] mb-4 font-light">
          {data.eventType}
        </p>

        <h1 className="text-5xl sm:text-6xl md:text-[6.5rem] font-serif leading-[1.02] mb-2 tracking-tight">
          {data.celebrantName}
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-light italic text-white/70 mb-8">
          {data.surname}
        </h2>

        <div className="flex items-center justify-center gap-5 my-8">
          <div className="h-px w-20 bg-white/20" />
          <div className="w-1.5 h-1.5 rotate-45 bg-rose" />
          <div className="h-px w-20 bg-white/20" />
        </div>

        <p className="text-sm md:text-base text-white/55 tracking-[0.18em] mb-16 font-light">
          {data.eventDate}
        </p>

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

      <div className="hidden lg:flex absolute right-8 bottom-1/3 flex-col items-center gap-3">
        <p
          className="text-[9px] uppercase tracking-[0.4em] text-white/25"
          style={{ writingMode: 'vertical-rl' }}
        >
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
        <h2 className="text-4xl font-serif text-rose">{data.finishedMessage}</h2>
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
              className="rounded-3xl bg-[#fdf8f9] p-8 border-t-2 border-rose/30 shadow-sm hover:border-rose/70 transition-colors duration-300"
            >
              <div className="text-5xl md:text-6xl font-serif text-rose mb-3 tabular-nums tracking-tight">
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
    <section className="py-24 px-6 bg-[#fdf8f9]">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text={data.title} />
        <SectionTitle>
          Quince años de sueños,
          <br />
          <span className="italic font-light">amor y momentos únicos.</span>
        </SectionTitle>

        {data.intro && (
          <p className="text-neutral-500 text-base md:text-lg font-light leading-relaxed mb-12 max-w-2xl mx-auto">
            {data.intro}
          </p>
        )}

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-rose/15 -translate-x-1/2 hidden md:block" />

          <div className="space-y-10">
            {data.timelineItems.map((item, i) => (
              <div
                key={i}
                className={`relative flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-12`}
              >
                <div className={`flex-1 text-center ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <span className="block text-[10px] uppercase tracking-[0.4em] text-rose/70 mb-2">{item.year}</span>
                  <h3 className="text-xl font-serif text-neutral-800 mb-2">{item.title}</h3>
                  <p className="text-neutral-500 text-sm font-light leading-relaxed">{item.text}</p>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-10 h-10 rounded-full border-2 border-rose/40 bg-white items-center justify-center shrink-0 shadow-sm">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose/60" />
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

// ============================================================
// SECTION: PARENTS
// ============================================================
function ParentsSection({ data }) {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Mis Padres" />
        <SectionTitle>{data.title}</SectionTitle>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Mother */}
          <div className="rounded-3xl border border-rose/15 bg-[#fdf8f9] p-10 text-center shadow-sm">
            <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-6">
              <span className="text-rose text-xl">♡</span>
            </div>
            <RoseBadge>Mamá</RoseBadge>
            <h3 className="text-xl font-serif text-neutral-800 mt-4 mb-3">{data.mother.name}</h3>
            <p className="text-neutral-400 text-sm font-light italic leading-relaxed">"{data.mother.message}"</p>
          </div>

          {/* Father */}
          <div className="rounded-3xl border border-rose/15 bg-[#fdf8f9] p-10 text-center shadow-sm">
            <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-6">
              <span className="text-rose text-xl">♡</span>
            </div>
            <RoseBadge>Papá</RoseBadge>
            <h3 className="text-xl font-serif text-neutral-800 mt-4 mb-3">{data.father.name}</h3>
            <p className="text-neutral-400 text-sm font-light italic leading-relaxed">"{data.father.message}"</p>
          </div>
        </div>

        {data.message && (
          <p className="text-neutral-400 text-sm font-light italic max-w-xl mx-auto">{data.message}</p>
        )}
      </div>
    </section>
  );
}

// ============================================================
// SECTION: GODPARENTS
// ============================================================
function GodparentsSection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#fdf8f9]">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Con su apoyo" />
        <SectionTitle>{data.title}</SectionTitle>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {data.godparents.map((gp, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-rose/10 px-5 py-6 shadow-sm hover:border-rose/40 hover:shadow-md transition-all duration-300"
            >
              <RoseBadge>{gp.category}</RoseBadge>
              <p className="text-neutral-700 text-sm font-serif mt-3 leading-snug">{gp.names}</p>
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
    <section className="py-24 px-6 bg-rose text-white">
      <div className="max-w-3xl mx-auto text-center">
        <div className="text-6xl font-serif text-white/20 leading-none mb-6">"</div>
        <blockquote className="text-xl md:text-2xl font-serif italic leading-relaxed mb-8 font-light">
          {data.quote}
        </blockquote>
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px w-10 bg-white/30" />
          <span className="text-white/60 text-[10px] uppercase tracking-[0.4em]">{data.author}</span>
          <div className="h-px w-10 bg-white/30" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: CEREMONY (Misa)
// ============================================================
function CeremonySection({ data }) {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text={data.label || 'Misa de XV Años'} />
          <SectionTitle>La Bendición del Gran Día</SectionTitle>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-xl">
            {data.image && (
              <img src={data.image} alt={data.place} className="w-full h-full object-cover" />
            )}
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-[9px] uppercase tracking-[0.4em] text-rose/70 mb-2">Lugar</p>
              <h3 className="text-2xl font-serif text-neutral-800">{data.place}</h3>
            </div>
            <RoseDivider />
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-rose/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-rose text-xs">📍</span>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-400 mb-1">Dirección</p>
                  <p className="text-neutral-700 text-sm font-light">{data.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-rose/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-rose text-xs">🕐</span>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-400 mb-1">Horario</p>
                  <p className="text-neutral-700 text-sm font-light">{data.time} · {data.date}</p>
                </div>
              </div>
            </div>
            {data.note && (
              <p className="text-neutral-400 text-xs italic font-light border-l-2 border-rose/20 pl-4">
                {data.note}
              </p>
            )}
            <a
              href={data.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-rose/30 text-rose text-[10px] uppercase tracking-[0.3em] px-7 py-3.5 rounded-full hover:bg-rose hover:text-white transition-all duration-300"
            >
              Ver en Mapa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: RECEPTION (Salón de Fiesta)
// ============================================================
function ReceptionSection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#fdf8f9]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text={data.label || 'Recepción'} />
          <SectionTitle>La Fiesta Nos Espera</SectionTitle>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6 order-2 md:order-1">
            <div>
              <p className="text-[9px] uppercase tracking-[0.4em] text-rose/70 mb-2">Venue</p>
              <h3 className="text-2xl font-serif text-neutral-800">{data.venue}</h3>
            </div>
            <RoseDivider />
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-rose/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-rose text-xs">📍</span>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-400 mb-1">Dirección</p>
                  <p className="text-neutral-700 text-sm font-light">{data.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-rose/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-rose text-xs">🕐</span>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-400 mb-1">Horario</p>
                  <p className="text-neutral-700 text-sm font-light">{data.time} · {data.date}</p>
                </div>
              </div>
              {data.parking && (
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-rose/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-rose text-xs">🚗</span>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-400 mb-1">Estacionamiento</p>
                    <p className="text-neutral-700 text-sm font-light">{data.parking}</p>
                  </div>
                </div>
              )}
            </div>
            <a
              href={data.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-rose/30 text-rose text-[10px] uppercase tracking-[0.3em] px-7 py-3.5 rounded-full hover:bg-rose hover:text-white transition-all duration-300"
            >
              Ver en Mapa
            </a>
          </div>

          <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-xl order-1 md:order-2">
            {data.image && (
              <img src={data.image} alt={data.venue} className="w-full h-full object-cover" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: COURT OF HONOR
// ============================================================
function CourtSection({ data }) {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Mi Corte" />
        <SectionTitle>{data.title}</SectionTitle>

        {data.waltzSong && (
          <p className="text-neutral-400 text-sm font-light mb-10">
            Vals:{' '}
            <span className="italic text-rose">{data.waltzSong}</span>
          </p>
        )}

        <div className="grid md:grid-cols-2 gap-10">
          {/* Damas */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-rose/15" />
              <span className="text-[9px] uppercase tracking-[0.4em] text-rose">Damas de Honor</span>
              <div className="h-px flex-1 bg-rose/15" />
            </div>
            <div className="space-y-3">
              {data.damas.map((d, i) => (
                <div key={i} className="flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-[#fdf8f9] border border-rose/10 hover:border-rose/30 transition-colors">
                  <div className="w-7 h-7 rounded-full bg-rose/10 flex items-center justify-center text-rose text-xs shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-neutral-700 font-serif text-sm">{d.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chambelanes */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-rose/15" />
              <span className="text-[9px] uppercase tracking-[0.4em] text-rose">Chambelanes</span>
              <div className="h-px flex-1 bg-rose/15" />
            </div>
            <div className="space-y-3">
              {data.chambelanes.map((c, i) => (
                <div key={i} className="flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-[#fdf8f9] border border-rose/10 hover:border-rose/30 transition-colors">
                  <div className="w-7 h-7 rounded-full bg-rose/10 flex items-center justify-center text-rose text-xs shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-neutral-700 font-serif text-sm">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: TIMELINE / AGENDA
// ============================================================
function TimelineSection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#fdf8f9]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text="Programa" />
          <SectionTitle>{data.title}</SectionTitle>
        </div>

        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-rose/15" />

          <div className="space-y-6">
            {data.events.map((ev, i) => (
              <div key={i} className="flex gap-8 items-start group">
                <div className="relative shrink-0 w-10 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-white border-2 border-rose/30 group-hover:border-rose flex items-center justify-center shadow-sm transition-colors duration-300 z-10">
                    <div className="w-2 h-2 rounded-full bg-rose/50 group-hover:bg-rose transition-colors duration-300" />
                  </div>
                </div>
                <div className="flex-1 pb-6">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="text-rose text-xs font-light tracking-widest">{ev.hour}</span>
                    <div className="h-px w-4 bg-rose/20" />
                    <span className="text-neutral-800 font-serif text-base">{ev.title}</span>
                  </div>
                  <p className="text-neutral-400 text-sm font-light">{ev.description}</p>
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
// SECTION: DRESSCODE
// ============================================================
function DresscodeSection({ data }) {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Vestimenta" />
        <SectionTitle>Dress Code</SectionTitle>

        <RoseBadge>{data.mode}</RoseBadge>

        <div className="flex flex-wrap justify-center gap-4 mt-10 mb-10">
          {data.colors.map((c, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div
                className="w-14 h-14 rounded-full border-4 border-white shadow-lg"
                style={{ backgroundColor: c.hex }}
              />
              <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-400">{c.name}</span>
            </div>
          ))}
        </div>

        {data.restrictions.length > 0 && (
          <div className="mt-8 max-w-md mx-auto space-y-3">
            <p className="text-[9px] uppercase tracking-[0.4em] text-rose/70 mb-4">Consideraciones</p>
            {data.restrictions.map((r, i) => (
              <div key={i} className="flex items-start gap-3 text-left">
                <span className="text-rose/50 text-xs mt-0.5 shrink-0">·</span>
                <p className="text-neutral-500 text-sm font-light">{r}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ============================================================
// SECTION: GALLERY
// ============================================================
function GallerySection({ data }) {
  const [selected, setSelected] = useState(null);

  return (
    <section className="py-24 px-6 bg-[#fdf8f9]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text="Galería" />
          <SectionTitle>{data.title}</SectionTitle>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {data.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(img)}
              className="group relative overflow-hidden rounded-2xl aspect-square shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-rose/0 group-hover:bg-rose/10 transition-colors duration-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 text-white/60 hover:text-white flex items-center justify-center"
            onClick={() => setSelected(null)}
          >
            ✕
          </button>
          <img
            src={selected.src}
            alt={selected.alt}
            className="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

// ============================================================
// SECTION: VIDEO
// ============================================================
function VideoSection({ data }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (!videoRef.current) return;
    if (playing) { videoRef.current.pause(); } else { videoRef.current.play(); }
    setPlaying(!playing);
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Video" />
        <SectionTitle>{data.title}</SectionTitle>

        <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video bg-neutral-900">
          <video
            ref={videoRef}
            src={data.videoUrl}
            poster={data.poster}
            className="w-full h-full object-cover"
            onEnded={() => setPlaying(false)}
          />
          {!playing && (
            <button
              onClick={toggle}
              className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors group"
            >
              <div className="w-20 h-20 rounded-full bg-rose flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[18px] border-l-white ml-1" />
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: ACCOMMODATION
// ============================================================
function AccommodationSection({ data }) {
  const stars = (n) => Array.from({ length: n }, (_, i) => <span key={i} className="text-rose text-xs">★</span>);

  return (
    <section className="py-24 px-6 bg-[#fdf8f9]">
      <div className="max-w-5xl mx-auto text-center">
        <SectionLabel text="Hospedaje" />
        <SectionTitle>{data.title}</SectionTitle>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {data.hotels.map((hotel, i) => (
            <div key={i} className="rounded-3xl bg-white border border-rose/10 p-8 shadow-sm hover:border-rose/30 hover:shadow-md transition-all text-left">
              <div className="flex gap-0.5 mb-4">{stars(hotel.stars)}</div>
              <h3 className="text-lg font-serif text-neutral-800 mb-2">{hotel.name}</h3>
              <p className="text-xs text-rose/70 font-light tracking-wider mb-4">{hotel.distance}</p>
              <p className="text-neutral-400 text-sm font-light mb-2">{hotel.address}</p>
              <p className="text-neutral-500 text-sm font-light">{hotel.phone}</p>
            </div>
          ))}
        </div>

        {data.discounts.length > 0 && (
          <div className="inline-flex flex-col gap-3 bg-rose/5 border border-rose/15 rounded-2xl px-8 py-6">
            <p className="text-[9px] uppercase tracking-[0.4em] text-rose mb-2">Códigos de Descuento</p>
            {data.discounts.map((d, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-neutral-600">
                <span className="font-light">{d.hotel}</span>
                <span className="text-rose/40">·</span>
                <code className="bg-rose/10 text-rose px-2 py-0.5 rounded text-xs font-mono">{d.code}</code>
                <span className="text-neutral-400 text-xs">{d.discount}</span>
              </div>
            ))}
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
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Transporte" />
        <SectionTitle>Cómo Llegar</SectionTitle>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.shuttleInfo?.enabled && (
            <div className="rounded-3xl bg-[#fdf8f9] border border-rose/10 p-8 text-left">
              <div className="w-12 h-12 rounded-full bg-rose/10 flex items-center justify-center mb-6">
                <span className="text-rose text-lg">🚌</span>
              </div>
              <h3 className="font-serif text-neutral-800 mb-3">Shuttle</h3>
              <p className="text-neutral-500 text-sm font-light mb-2">{data.shuttleInfo.departure}</p>
              <p className="text-neutral-500 text-sm font-light mb-4">{data.shuttleInfo.return}</p>
              {data.shuttleInfo.note && (
                <p className="text-rose/70 text-xs italic font-light">{data.shuttleInfo.note}</p>
              )}
            </div>
          )}

          <div className="rounded-3xl bg-[#fdf8f9] border border-rose/10 p-8 text-left">
            <div className="w-12 h-12 rounded-full bg-rose/10 flex items-center justify-center mb-6">
              <span className="text-rose text-lg">🚗</span>
            </div>
            <h3 className="font-serif text-neutral-800 mb-3">Estacionamiento</h3>
            <p className="text-neutral-500 text-sm font-light">{data.parking}</p>
          </div>

          {data.uberCode && (
            <div className="rounded-3xl bg-[#fdf8f9] border border-rose/10 p-8 text-left">
              <div className="w-12 h-12 rounded-full bg-rose/10 flex items-center justify-center mb-6">
                <span className="text-rose text-lg">📱</span>
              </div>
              <h3 className="font-serif text-neutral-800 mb-3">Uber / App</h3>
              <p className="text-neutral-500 text-sm font-light">{data.uberCode}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION: GIFT REGISTRY
// ============================================================
function GiftRegistrySection({ data }) {
  return (
    <section className="py-24 px-6 bg-[#fdf8f9]">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel text="Regalos" />
        <SectionTitle>{data.title}</SectionTitle>

        {data.message && (
          <p className="text-neutral-500 text-base font-light mb-12 max-w-xl mx-auto">{data.message}</p>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {data.stores.map((store, i) => (
            <a
              key={i}
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl bg-white border border-rose/10 p-8 hover:border-rose/40 hover:shadow-lg transition-all duration-300 group text-center"
            >
              <h3 className="font-serif text-lg text-neutral-800 mb-2 group-hover:text-rose transition-colors">{store.name}</h3>
              <p className="text-neutral-400 text-sm font-light">{store.detail}</p>
            </a>
          ))}
        </div>

        {data.bankAccount && (
          <div className="inline-block bg-white border border-rose/15 rounded-3xl px-10 py-8 shadow-sm text-left">
            <p className="text-[9px] uppercase tracking-[0.4em] text-rose text-center mb-6">
              {data.bankAccount.note}
            </p>
            <div className="space-y-3 text-sm text-neutral-600">
              <div className="flex justify-between gap-6">
                <span className="text-neutral-400 font-light text-xs uppercase tracking-widest">Banco</span>
                <span className="font-serif">{data.bankAccount.bank}</span>
              </div>
              <div className="flex justify-between gap-6">
                <span className="text-neutral-400 font-light text-xs uppercase tracking-widest">CLABE</span>
                <code className="font-mono text-xs text-rose">{data.bankAccount.clabe}</code>
              </div>
              <div className="flex justify-between gap-6">
                <span className="text-neutral-400 font-light text-xs uppercase tracking-widest">A nombre de</span>
                <span className="font-serif">{data.bankAccount.beneficiary}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ============================================================
// SECTION: RSVP
// ============================================================
function RSVPSection({ data }) {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState(1);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hola! Confirmo mi asistencia a los XV de Sofía Valentina.\n\nNombre: ${name}\nInvitados: ${guests}`
    );
    window.open(`https://wa.me/${data.whatsappNumber}?text=${msg}`, '_blank');
    setSent(true);
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-xl mx-auto text-center">
        <SectionLabel text="Confirmación" />
        <SectionTitle>¿Nos Acompañas?</SectionTitle>

        {data.message && (
          <p className="text-neutral-500 text-base font-light mb-10">{data.message}</p>
        )}

        {sent ? (
          <div className="rounded-3xl border border-rose/20 bg-rose/5 p-12">
            <div className="text-5xl mb-4">🌸</div>
            <h3 className="text-2xl font-serif text-rose mb-3">¡Gracias!</h3>
            <p className="text-neutral-500 font-light">Tu confirmación fue enviada por WhatsApp. ¡Te espero con mucho cariño!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              placeholder="Tu nombre completo"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              className="w-full border border-neutral-200 rounded-2xl px-6 py-4 text-sm font-light text-neutral-800 placeholder-neutral-300 focus:outline-none focus:border-rose/50 transition-colors"
            />
            <div className="flex items-center gap-4 justify-center">
              <span className="text-neutral-500 text-sm font-light">Número de invitados:</span>
              <div className="flex items-center gap-3 border border-neutral-200 rounded-full px-5 py-2">
                <button
                  type="button"
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="text-rose w-6 h-6 flex items-center justify-center text-lg hover:opacity-60 transition-opacity"
                >
                  −
                </button>
                <span className="text-neutral-800 w-5 text-center text-sm font-serif">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests(Math.min(data.maxGuests || 5, guests + 1))}
                  className="text-rose w-6 h-6 flex items-center justify-center text-lg hover:opacity-60 transition-opacity"
                >
                  +
                </button>
              </div>
            </div>
            <p className="text-neutral-400 text-xs font-light">
              Confirmar antes del <span className="text-rose">{data.deadline}</span>
            </p>
            <button
              type="submit"
              className="w-full bg-rose text-white py-4 rounded-2xl text-[10px] uppercase tracking-[0.35em] font-light hover:bg-rose-dark transition-colors duration-300"
            >
              Confirmar por WhatsApp
            </button>
          </form>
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
    <section className="py-24 px-6 bg-[#fdf8f9]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text="FAQ" />
          <SectionTitle>{data.title}</SectionTitle>
        </div>

        <div className="space-y-3">
          {data.questions.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-rose/10 bg-white overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-7 py-5 text-left gap-4"
              >
                <span className="font-serif text-neutral-800 text-sm">{item.q}</span>
                <span className={`text-rose text-lg shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-7 pb-6 pt-0">
                  <div className="h-px bg-rose/10 mb-4" />
                  <p className="text-neutral-500 text-sm font-light leading-relaxed">{item.a}</p>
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
    <section className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <SectionLabel text="Comparte" />
        <SectionTitle>Súmate a la Fiesta</SectionTitle>

        {data.message && (
          <p className="text-neutral-500 text-base font-light mb-10">{data.message}</p>
        )}

        <div className="inline-flex items-center gap-4 bg-rose/5 border border-rose/20 rounded-full px-10 py-5 mb-6">
          <span className="text-rose text-2xl">🌸</span>
          <span className="font-serif text-2xl md:text-3xl text-rose tracking-wide">{data.hashtag}</span>
        </div>

        {data.instagramHandle && (
          <p className="text-neutral-400 text-sm font-light">
            Sígueme en Instagram:{' '}
            <span className="text-rose">{data.instagramHandle}</span>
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
    <footer className="bg-neutral-900 text-white py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-10 bg-rose/30" />
          <span className="text-rose/60 text-xs">✦</span>
          <div className="h-px w-10 bg-rose/30" />
        </div>

        <h2 className="text-4xl md:text-5xl font-serif mb-2 text-white/90">{data.celebrantName}</h2>
        <p className="text-[9px] uppercase tracking-[0.5em] text-white/30 mb-10">{data.hashtag} · {data.year}</p>

        <p className="text-white/50 text-sm font-light italic mb-12 max-w-sm mx-auto">
          {data.thankYouMessage}
        </p>

        <div className="flex items-center justify-center gap-6 flex-wrap mb-12">
          {data.socialLinks.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] uppercase tracking-[0.35em] text-white/30 hover:text-rose transition-colors duration-300"
            >
              {link.platform}
            </a>
          ))}
        </div>

        <div className="h-px bg-white/5 mb-8" />

        <p className="text-white/20 text-[9px] tracking-[0.3em] uppercase">
          Hecho con amor · Invitae · {data.year}
        </p>
      </div>
    </footer>
  );
}

// ============================================================
// SECTION: FLOATING ACTIONS
// ============================================================
function FloatingActions({ whatsappNumber, mapsUrl }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3">
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg hover:bg-emerald-600 hover:scale-110 transition-all duration-200"
        title="WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* Maps */}
      {mapsUrl && (
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-rose text-white flex items-center justify-center shadow-lg hover:bg-rose-dark hover:scale-110 transition-all duration-200"
          title="Mapa"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
        </a>
      )}

      {/* Scroll to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-12 h-12 rounded-full bg-white/90 border border-neutral-200 text-neutral-600 flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all duration-200"
          title="Ir arriba"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}

// ============================================================
// DYNAMIC SECTION REGISTRY
// ============================================================
const SECTION_REGISTRY = {
  hero: ({ data }) => <HeroSection data={data} />,
  countdown: ({ data }) => <CountdownSection data={data} />,
  story: ({ data }) => <StorySection data={data} />,
  parents: ({ data }) => <ParentsSection data={data} />,
  godparents: ({ data }) => <GodparentsSection data={data} />,
  quote: ({ data }) => <QuoteSection data={data} />,
  ceremony: ({ data }) => <CeremonySection data={data} />,
  reception: ({ data }) => <ReceptionSection data={data} />,
  court: ({ data }) => <CourtSection data={data} />,
  timeline: ({ data }) => <TimelineSection data={data} />,
  dresscode: ({ data }) => <DresscodeSection data={data} />,
  gallery: ({ data }) => <GallerySection data={data} />,
  video: ({ data }) => <VideoSection data={data} />,
  accommodation: ({ data }) => <AccommodationSection data={data} />,
  transportation: ({ data }) => <TransportationSection data={data} />,
  giftregistry: ({ data }) => <GiftRegistrySection data={data} />,
  rsvp: ({ data }) => <RSVPSection data={data} />,
  faq: ({ data }) => <FAQSection data={data} />,
  socialwall: ({ data }) => <SocialWallSection data={data} />,
  footer: ({ data }) => <FooterSection data={data} />,
};

// ============================================================
// ROOT COMPONENT
// ============================================================
export default function InvitacionXV({ slug }) {
  const { data: invitation, isPending, error } = useQuery({
    queryKey: ['invitation', slug],
    queryFn: () => fetchInvitation(slug),
  });

  if (isPending) {
    return (
      <div className="min-h-screen bg-[#fdf8f9] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-rose/20 border-t-rose animate-spin mx-auto mb-6" />
          <p className="text-[9px] uppercase tracking-[0.5em] text-neutral-400">Cargando invitación...</p>
        </div>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen bg-[#fdf8f9] flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <p className="text-rose text-4xl mb-6">🌸</p>
          <h2 className="font-serif text-2xl text-neutral-800 mb-3">Invitación no encontrada</h2>
          <p className="text-neutral-400 text-sm font-light">
            Verifica el enlace o contacta al organizador del evento.
          </p>
        </div>
      </div>
    );
  }

  const { sections = [], settings = {} } = invitation;
  const sorted = [...sections]
    .filter(s => s.enabled)
    .sort((a, b) => a.order - b.order);

  return (
    <div
      className="font-sans antialiased"
      style={{ backgroundColor: invitation.theme?.bgBase || '#fdf8f9', color: invitation.theme?.text || '#1a1a1a' }}
    >
      {sorted.map((section) => {
        const Renderer = SECTION_REGISTRY[section.type];
        if (!Renderer) return null;
        return <Renderer key={`${section.type}-${section.order}`} data={section.data} />;
      })}

      <FloatingActions
        whatsappNumber={settings.whatsappNumber}
        mapsUrl={settings.mapsUrl}
      />
    </div>
  );
}
