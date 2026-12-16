import { asArray } from '../../core/text.js';
import { useCountdown } from '../../core/useCountdown.js';
import { DateSeal, DottedRule, EucalyptusBranch, EucalyptusCorner, RusticHeading, Sprig } from './ornaments.jsx';

// Rustic versions of the wedding sections. Each one reads exactly the same
// `data` keys as the classic wedding design, so content edited in the
// dashboard renders in either design without changes.
//
// Layout: the hero is a kraft envelope on a wooden table; every other section
// is a slice of one long kraft sheet (`rustic-sheet`), separated by dotted
// rules, with eucalyptus in alternating corners. The footer sits on the table.

function MapsLink({ href }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rustic-caps self-start inline-flex items-center min-h-[44px] underline underline-offset-[6px] decoration-1 hover:opacity-70 transition-opacity"
    >
      Ver ubicación
    </a>
  );
}

function Sheet({ className = '', children }) {
  return <section className={`rustic-sheet px-7 md:px-16 ${className}`}>{children}</section>;
}

// "Ana & Tomás" / "Ana y Tomás" -> ['Ana', 'Tomás']; anything else stays whole.
export function splitNames(names) {
  const parts = (names || '')
    .split(/\s+(?:&|y)\s+/i)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length === 2 ? parts : null;
}

// The names sheet, framed by eucalyptus. The hero renders it in the page and
// EnvelopeIntro renders the same sheet as the card inside the envelope, so the
// card that zooms out of the envelope is exactly the sheet it lands on.
// `animated={false}` drops the scroll-driven motion for that copy.
export function NamesSheet({ data, animated = true, as: Tag = 'section', className = '', ...props }) {
  const names = splitNames(data.celebrantNames);
  const reveal = animated ? 'rr-reveal ' : '';
  return (
    <Tag
      {...props}
      className={`rustic-sheet px-14 pt-28 pb-24 md:pt-36 md:pb-32 text-center flex flex-col items-center justify-center gap-2 ${className}`}
    >
      <EucalyptusCorner
        corner="top-left"
        animated={animated}
        className="top-0 left-0 w-[230px] h-[230px] md:w-[300px] md:h-[300px]"
      />
      <EucalyptusCorner
        corner="bottom-right"
        animated={animated}
        className="bottom-0 right-0 w-[170px] h-[170px] md:w-[260px] md:h-[260px]"
      />
      {data.subtitle && <p className={`${reveal}rustic-caps`}>{data.subtitle}</p>}
      <h1 className={`${reveal}rustic-script text-[66px] md:text-8xl leading-[1.05] mt-2`}>
        {names ? (
          <>
            {names[0]}
            <span className="block font-serif text-[26px] md:text-3xl leading-none my-1">&amp;</span>
            {names[1]}
          </>
        ) : (
          data.celebrantNames
        )}
      </h1>
      {data.eventDate && <p className={`${reveal}rustic-caps mt-3 max-w-[16rem]`}>{data.eventDate}</p>}
    </Tag>
  );
}

// The envelope that opens the page lives in EnvelopeIntro (rendered by the
// design root); the hero section itself is the first slice of the sheet.
export function HeroSection({ data }) {
  return <NamesSheet id="rustic-names" data={data} className="mt-10" />;
}

export function CountdownSection({ data }) {
  const t = useCountdown(data.targetDate);
  const labels = data.labels || {};
  const entries = [
    [t.days, labels.days],
    [t.hours, labels.hours],
    [t.minutes, labels.minutes],
    [t.seconds, labels.seconds],
  ];

  return (
    <Sheet className="pb-16 text-center flex flex-col items-center gap-6">
      <span id="countdown" />
      <DottedRule />
      <DateSeal date={data.targetDate} />
      {t.finished ? (
        <p className="rr-reveal rustic-script text-5xl">{data.finishedMessage}</p>
      ) : (
        <div className="rr-reveal grid grid-cols-4 self-stretch max-w-md mx-auto w-full">
          {entries.map(([value, label], i) => (
            <div key={i} className="flex flex-col">
              <span className="text-4xl leading-tight tabular-nums">{String(value).padStart(2, '0')}</span>
              <span className="rustic-caps !text-[10px] !tracking-[0.1em] sm:!text-[11px] sm:!tracking-[0.22em]">
                {label}
              </span>
            </div>
          ))}
        </div>
      )}
    </Sheet>
  );
}

export function StorySection({ data }) {
  return (
    <Sheet className="pb-16 text-center flex flex-col items-center">
      <EucalyptusBranch
        className="-top-2.5 -right-10 w-[110px] h-[110px]"
        style={{ transform: 'scaleX(-1) rotate(-30deg)' }}
      />
      <DottedRule className="mb-12" />
      <RusticHeading label={data.title} title={data.headline} />
      <div className="flex flex-col items-center gap-6">
        {asArray(data.timelineItems).map((item, i) => (
          <div key={i} className="rr-reveal flex flex-col items-center gap-0.5 max-w-sm">
            <p className="rustic-caps !text-xs">{item.year}</p>
            <h3 className="rustic-script text-[38px] leading-tight">{item.title}</h3>
            <p>{item.text}</p>
            <Sprig className="w-[70px] h-6 mt-3" />
          </div>
        ))}
      </div>
    </Sheet>
  );
}

export function ParentsSection({ data }) {
  const families = [
    { label: 'Familia de la novia', family: data.bride },
    { label: 'Familia del novio', family: data.groom },
  ];
  return (
    <Sheet className="pb-16 text-center flex flex-col items-center">
      <DottedRule className="mb-12" />
      <RusticHeading label="Con la bendición de" title={data.title} />
      <div className="grid md:grid-cols-2 gap-10 w-full">
        {families.map(({ label, family }) => (
          <div key={label} className="rr-reveal flex flex-col items-center gap-1">
            <p className="rustic-caps !text-xs mb-2">{label}</p>
            {[family?.mother, family?.father].filter(Boolean).map((name) => (
              <p key={name} className="text-2xl">
                {name}
              </p>
            ))}
          </div>
        ))}
      </div>
      {data.message && <p className="rr-reveal italic text-xl max-w-xl mt-10">"{data.message}"</p>}
    </Sheet>
  );
}

export function GodparentsSection({ data }) {
  return (
    <Sheet className="pb-16 text-center flex flex-col items-center">
      <DottedRule className="mb-12" />
      <RusticHeading label="Padrinos" title={data.title} />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-6 w-full">
        {asArray(data.godparents).map((gp, i) => (
          <div key={i} className="rr-reveal flex flex-col items-center gap-1">
            <p className="rustic-caps !text-xs">{gp.category}</p>
            <p className="text-xl">{gp.names}</p>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

export function QuoteSection({ data }) {
  return (
    <Sheet className="pb-16 text-center flex flex-col items-center">
      <DottedRule className="mb-12" />
      <Sprig className="w-[70px] h-6 mb-6" />
      <blockquote className="rr-reveal italic text-2xl md:text-3xl leading-snug max-w-xl">{data.quote}</blockquote>
      {data.author && <p className="rr-reveal rustic-caps mt-6">{data.author}</p>}
    </Sheet>
  );
}

// Venue details on a kraft gift tag that swings in as it enters the view.
function VenueTag({ kind, title, lines, image, mapsUrl }) {
  return (
    <div className="rr-swing [filter:drop-shadow(0_10px_10px_rgba(60,35,15,0.35))]">
      <div className="rustic-tag relative flex items-center gap-5 pl-14 pr-6 py-6">
        <span
          aria-hidden="true"
          className="absolute left-5 top-1/2 -mt-[7px] w-3.5 h-3.5 rounded-full bg-[var(--kraft)] shadow-[inset_0_1px_2px_rgba(0,0,0,0.35),0_0_0_3px_#cdb48c]"
        />
        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
          <p className="rustic-caps !text-xs">{kind}</p>
          <h3 className="text-2xl font-semibold leading-tight">{title}</h3>
          {lines.filter(Boolean).map((line, i) => (
            <p key={i} className="italic">
              {line}
            </p>
          ))}
          <MapsLink href={mapsUrl} />
        </div>
        {image && (
          <img src={image} alt={kind} className="hidden sm:block w-28 h-28 object-cover flex-none rounded-sm" />
        )}
      </div>
    </div>
  );
}

export function CeremonySection({ data }) {
  return (
    <Sheet className="pb-6 flex flex-col">
      <DottedRule className="mb-12" />
      <RusticHeading label="El gran día" title="Dónde y cuándo" />
      <VenueTag
        kind="Ceremonia"
        title={data.place}
        lines={[[data.date, data.time].filter(Boolean).join(' · '), data.address]}
        image={data.image}
        mapsUrl={data.mapsUrl}
      />
    </Sheet>
  );
}

export function ReceptionSection({ data }) {
  return (
    <Sheet className="pt-6 pb-16 flex flex-col">
      <VenueTag
        kind="Recepción"
        title={data.venue}
        lines={[[data.date, data.time].filter(Boolean).join(' · '), data.address, data.parking]}
        image={data.image}
        mapsUrl={data.mapsUrl}
      />
    </Sheet>
  );
}

export function PartySection({ data }) {
  const details = [
    ['Lugar', data.location],
    ['Música', data.DJ],
    ['Horario', [data.startTime, data.endTime].filter(Boolean).join(' — ')],
  ].filter(([, value]) => value);
  return (
    <Sheet className="pb-16 text-center flex flex-col items-center">
      <DottedRule className="mb-12" />
      <RusticHeading label="Fiesta" title={data.title} />
      <div className="grid sm:grid-cols-3 gap-6 w-full">
        {details.map(([label, value]) => (
          <div key={label} className="rr-reveal flex flex-col items-center gap-1">
            <p className="rustic-caps !text-xs">{label}</p>
            <p className="text-xl">{value}</p>
          </div>
        ))}
      </div>
      {data.note && <p className="rr-reveal italic max-w-md mt-8">{data.note}</p>}
    </Sheet>
  );
}

export function TimelineSection({ data }) {
  return (
    <Sheet className="pb-16 flex flex-col">
      <DottedRule className="mb-12" />
      <RusticHeading label="Itinerario" title={data.title} />
      <div className="flex flex-col max-w-lg w-full mx-auto">
        {asArray(data.events).map((event, i) => (
          <div
            key={i}
            className="rr-reveal grid grid-cols-[6.25rem_minmax(0,1fr)] gap-3 sm:gap-4 py-4 border-t border-dotted border-[var(--rule)]"
          >
            <span className="text-xl sm:text-2xl tabular-nums whitespace-nowrap">{event.hour}</span>
            <div>
              <p className="text-xl font-semibold leading-snug">{event.title}</p>
              {event.description && <p className="italic">{event.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

export function DresscodeSection({ data }) {
  const restrictions = asArray(data.restrictions);
  return (
    <Sheet className="pb-16 text-center flex flex-col items-center">
      <DottedRule className="mb-12" />
      <RusticHeading label="Código de vestimenta" title={data.mode} />
      <div className="rr-reveal flex flex-wrap justify-center gap-5">
        {asArray(data.colors).map((color, i) => (
          <div key={i} className="flex flex-col items-center gap-2 w-20">
            <span
              className="w-11 h-11 rounded-full shadow-[0_0_0_1px_rgba(43,37,32,0.25)]"
              style={{
                background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.35), transparent 55%), ${color.hex}`,
              }}
            />
            <span className="text-sm leading-tight">{color.name}</span>
          </div>
        ))}
      </div>
      {restrictions.length > 0 && (
        <div className="rr-reveal mt-10 flex flex-col items-center gap-2">
          <p className="rustic-caps !text-xs">Por favor evitar</p>
          {restrictions.map((r, i) => (
            <p key={i} className="italic">
              {r}
            </p>
          ))}
        </div>
      )}
    </Sheet>
  );
}

export function FooterSection({ data }) {
  return (
    <>
      {/* Last slice of the sheet: closes the paper with the bottom corners. */}
      <div aria-hidden="true" className="rustic-sheet h-40">
        <EucalyptusCorner corner="bottom-right" className="bottom-0 right-0 w-[210px] h-[210px]" />
        <EucalyptusCorner corner="bottom-left" className="bottom-0 left-0 w-[120px] h-[120px]" />
      </div>
      <footer className="rr-reveal px-6 pt-14 pb-24 text-center text-[#f3e6d0] flex flex-col items-center gap-2">
        {data.thankYouMessage && <p className="rustic-caps">{data.thankYouMessage}</p>}
        <h2 className="rustic-script text-5xl md:text-7xl leading-tight">{data.coupleNames}</h2>
        {data.hashtag && <p className="rustic-caps !tracking-[0.24em] text-[#e2cfae]">{data.hashtag}</p>}
        {asArray(data.socialLinks).length > 0 && (
          <div className="flex items-center justify-center gap-6 flex-wrap mt-6">
            {asArray(data.socialLinks).map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="rustic-caps inline-flex items-center min-h-[44px] text-[#f3e6d0] hover:text-white transition-colors"
              >
                {link.platform}
              </a>
            ))}
          </div>
        )}
        {data.year && <p className="mt-10 text-sm italic text-[#e2cfae]">Hecho con amor · {data.year}</p>}
      </footer>
    </>
  );
}
