import eucalyptusUrl from './assets/eucalyptus.webp';
import gumnutsUrl from './assets/eucalyptus-gumnuts.webp';
import twineUrl from './assets/twine.webp';

// Decorative pieces of the rustic design: eucalyptus, the dried bouquet, the
// twine bow, dotted rules and the date seal. The eucalyptus and the twine are
// real photographs (see assets/CREDITS.md); text still comes from --ink.

const STEM = '#6b5a40';
const TWINE = '#8c6a3f';

// The eucalyptus photo is 800x924 with its stem at 59% of the width, top edge.
const BRANCH_W = 222;
const BRANCH_H = 257;
const STEM_X = 0.59 * BRANCH_W;

// Shared SVG symbols, rendered once per page by the design root so every
// corner reuses the same image. Ids are prefixed to stay unique on the page.
// (Hidden by size, not `display: none`, which would disable the pattern.)
export function EucalyptusDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
      <defs>
        {/* The photographed branch, hung from (10,195) and reaching up-right
            towards (190,12), the diagonal every corner is laid out on. */}
        <g id="rr-branch">
          <image
            href={eucalyptusUrl}
            x={-STEM_X}
            y="0"
            width={BRANCH_W}
            height={BRANCH_H}
            transform="translate(10 195) rotate(-135)"
          />
        </g>
        {/* Two branches growing from the top-left corner: one along the top edge, one down the side. */}
        <g id="rr-corner">
          <use href="#rr-branch" transform="translate(-15 -200) rotate(52 10 195) scale(0.8)" />
          <use href="#rr-branch" transform="translate(-15 -200) rotate(128 10 195) scale(0.68)" />
        </g>
        {/* Real jute: the cord photo as a stroke texture for the bow. */}
        <pattern id="rr-twine" patternUnits="userSpaceOnUse" width="56" height="3.2">
          <image href={twineUrl} width="56" height="3.2" preserveAspectRatio="none" />
        </pattern>
      </defs>
    </svg>
  );
}

const CORNER_FLIP = {
  'top-left': undefined,
  'top-right': 'scaleX(-1)',
  'bottom-left': 'scaleY(-1)',
  'bottom-right': 'scale(-1, -1)',
};

// Eucalyptus framing one corner of a sheet section. Place it with `className`
// (absolute position + size); `corner` mirrors it to the right spot.
// `animated={false}` drops the scroll-driven leaf motion (used by the copy of
// the names sheet inside the envelope, which is not on a scroll timeline).
export function EucalyptusCorner({ corner = 'top-left', className = '', animated = true }) {
  const fromLeft = corner.endsWith('left');
  const motion = animated ? (fromLeft ? 'rr-leaf-a' : 'rr-leaf-b') : '';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 230 230"
      className={`pointer-events-none absolute overflow-visible ${motion} ${className}`}
      style={{ transform: CORNER_FLIP[corner] }}
    >
      <use href="#rr-corner" />
    </svg>
  );
}

// Single loose branch, e.g. peeking in from a sheet's edge.
export function EucalyptusBranch({ className = '', style }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 230 230"
      className={`pointer-events-none absolute overflow-visible rr-leaf-b ${className}`}
      style={style}
    >
      <use href="#rr-branch" />
    </svg>
  );
}

// Tiny sprig of eucalyptus gumnuts on a stem: the separator between list items.
export function Sprig({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 70 24" className={`overflow-visible ${className}`}>
      <path d="M6 12H64" stroke={STEM} strokeWidth="1" />
      <image href={gumnutsUrl} x="23" y="-2" width="24" height="20" />
    </svg>
  );
}

// Dried bouquet (wheat, lavender, baby's breath) tied to the envelope with a
// twine band and bow. Drawn in a 280x200 box whose band sits at y=100.
// Flowers, band and knot are separate groups (rr-flowers / rr-band / rr-knot)
// so the opening sequence can move each one; the wrapper groups carry the CSS
// transform because it would replace an SVG `transform` attribute.
export function TwineAndBouquet({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 200"
      fill="none"
      strokeLinecap="round"
      className={`overflow-visible ${className}`}
    >
      <g className="rr-flowers">
        <g transform="translate(118 -70)">
          <path
            d="M55 196 L28 60 M55 196 L52 40 M55 196 L84 62 M55 196 L40 80 M55 196 L72 46"
            stroke="#8e7550"
            strokeWidth="1.2"
          />
          <g fill="#c9a56a">
            {[
              [29, 64, -12],
              [26, 54, -12],
              [24, 44, -12],
              [34, 60, 20],
              [31, 50, 20],
            ].map(([x, y, r]) => (
              <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.5" ry="5.2" transform={`rotate(${r} ${x} ${y})`} />
            ))}
          </g>
          <g fill="#8e87b5">
            {[
              [84, 64],
              [86, 56],
              [88, 48],
              [90, 41],
              [74, 50],
              [76, 42],
            ].map(([x, y]) => (
              <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.2" ry="3.8" />
            ))}
          </g>
          <g fill="#f4ede0" stroke="#cdbfa5" strokeWidth="0.6">
            {[
              [52, 40, 4],
              [45, 34, 3.5],
              [58, 33, 3.6],
              [50, 27, 3.4],
              [62, 41, 3.2],
              [42, 43, 3],
              [40, 80, 3.4],
              [35, 75, 3],
              [45, 74, 3],
            ].map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
            ))}
          </g>
          <image href={eucalyptusUrl} x="-6" y="0" width="52" height="60" transform="translate(56 112) rotate(-160)" />
        </g>
      </g>
      <g className="rr-band">
        <image href={twineUrl} x="0" y="96" width="280" height="8" preserveAspectRatio="none" />
      </g>
      <g className="rr-knot">
        <g transform="translate(173 100)">
          {/* Dark under-stroke for definition, then the jute texture on top. */}
          {[TWINE, 'url(#rr-twine)'].map((stroke, i) => (
            <g key={stroke} stroke={stroke} strokeWidth={i ? 3 : 3.6}>
              <path d="M0 0C-25-20-45-12-30 2C-22 10-8 6 0 0Z" />
              <path d="M0 0C25-20 45-12 30 2C22 10 8 6 0 0Z" />
              <path d="M0 0C-10 20-18 38-24 50" />
              <path d="M0 0C10 22 16 38 26 48" />
            </g>
          ))}
          <circle r="4.5" fill={TWINE} />
          <circle r="3.6" fill="url(#rr-twine)" />
        </g>
      </g>
    </svg>
  );
}

// Dotted separator at the top of a sheet section.
export function DottedRule({ className = '' }) {
  return <div aria-hidden="true" className={`rustic-rule self-stretch ${className}`} />;
}

// Section heading: tracked capitals over an optional script title.
export function RusticHeading({ label, title }) {
  if (!label && !title) return null;
  return (
    <div className="rr-reveal text-center flex flex-col items-center gap-1 mb-10">
      {label && <p className="rustic-caps">{label}</p>}
      {title && (
        <h2
          className={`rustic-script ${
            title.length > 28 ? 'text-[34px] md:text-5xl leading-snug max-w-xl' : 'text-5xl md:text-6xl leading-tight'
          }`}
        >
          {title}
        </h2>
      )}
    </div>
  );
}

// Splits a date into the pieces the seal prints. Returns null when the value
// is not a valid date, so the seal is simply left out.
export function dateParts(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return null;
  const fmt = (options) => date.toLocaleDateString('es', options).replace('.', '').toUpperCase();
  return {
    weekday: fmt({ weekday: 'long' }),
    day: String(date.getDate()).padStart(2, '0'),
    month: fmt({ month: 'short' }),
    year: String(date.getFullYear()),
  };
}

// The printed-invitation date lockup: weekday on an arc, the day in a circle,
// month and year between rules. Circle and rules draw in on scroll.
export function DateSeal({ date }) {
  const parts = dateParts(date);
  if (!parts) return null;
  const text = { fill: 'currentColor', stroke: 'none', fontFamily: "'Cormorant Garamond', Georgia, serif" };
  return (
    <svg
      role="img"
      aria-label={`${parts.weekday} ${parts.day} ${parts.month} ${parts.year}`}
      viewBox="0 0 300 150"
      className="rustic-draw w-full max-w-[300px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path id="rr-seal-arc" d="M92 78 A 62 62 0 0 1 208 78" stroke="none" />
      <text {...text} fontSize="16" fontWeight="600" letterSpacing="4">
        <textPath href="#rr-seal-arc" startOffset="50%" textAnchor="middle">
          {parts.weekday}
        </textPath>
      </text>
      <circle cx="150" cy="100" r="34" pathLength="100" />
      <text {...text} x="150" y="113" textAnchor="middle" fontSize="38">
        {parts.day}
      </text>
      <line x1="30" y1="84" x2="112" y2="84" pathLength="100" />
      <line x1="30" y1="118" x2="112" y2="118" pathLength="100" />
      <line x1="188" y1="84" x2="270" y2="84" pathLength="100" />
      <line x1="188" y1="118" x2="270" y2="118" pathLength="100" />
      <text {...text} x="71" y="108" textAnchor="middle" fontSize="20" fontWeight="500" letterSpacing="2">
        {parts.month}
      </text>
      <text {...text} x="229" y="108" textAnchor="middle" fontSize="20" fontWeight="500" letterSpacing="2">
        {parts.year}
      </text>
    </svg>
  );
}
