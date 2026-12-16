import { useCallback, useState } from 'react';
import SectionRenderer from '../../core/SectionRenderer.jsx';
import FloatingActions from '../shared/FloatingActions.jsx';
import { RsvpSection } from '../shared/Rsvp.jsx';
import {
  AccommodationSection,
  FaqSection,
  GallerySection,
  GiftRegistrySection,
  SocialWallSection,
  TransportationSection,
  VideoSection,
} from '../shared/sections.jsx';
import {
  CeremonySection,
  CountdownSection,
  DresscodeSection,
  FooterSection,
  GodparentsSection,
  HeroSection,
  ParentsSection,
  PartySection,
  QuoteSection,
  ReceptionSection,
  StorySection,
  TimelineSection,
} from './sections.jsx';
import EnvelopeIntro from './EnvelopeIntro.jsx';
import { EucalyptusDefs } from './ornaments.jsx';
import './rustic.css';

// Same section types as the classic wedding design (the shared contract), so
// switching an event's design never loses content. Shared sections join the
// kraft sheet through rustic.css, scoped to `.design-rustic`.
export const weddingRusticRegistry = {
  hero: HeroSection,
  countdown: CountdownSection,
  story: StorySection,
  parents: ParentsSection,
  godparents: GodparentsSection,
  quote: QuoteSection,
  ceremony: CeremonySection,
  reception: ReceptionSection,
  party: PartySection,
  timeline: TimelineSection,
  dresscode: DresscodeSection,
  gallery: GallerySection,
  video: VideoSection,
  accommodation: AccommodationSection,
  transportation: TransportationSection,
  giftregistry: GiftRegistrySection,
  rsvp: RsvpSection,
  faq: FaqSection,
  socialwall: SocialWallSection,
  footer: FooterSection,
};

export default function WeddingRusticDesign({ invitation, guest, slug }) {
  const { sections, settings, assets } = invitation;
  // The envelope opens the invitation whenever a hero section is enabled,
  // wherever it sits in the order; without one the page shows directly.
  const hero = (Array.isArray(sections) ? sections : []).find((s) => s?.type === 'hero' && s.enabled !== false);
  const [sealed, setSealed] = useState(Boolean(hero));
  const unseal = useCallback(() => setSealed(false), []);
  // While sealed, the page behind the envelope cannot be focused or clicked.
  const behind = sealed ? { inert: '', 'aria-hidden': true } : {};

  return (
    <div className="design-rustic flow-root overflow-x-clip">
      <EucalyptusDefs />
      {hero && sealed && <EnvelopeIntro hero={hero.data || {}} guest={guest} onOpened={unseal} />}
      <main {...behind}>
        <SectionRenderer
          sections={sections}
          registry={weddingRusticRegistry}
          context={{ settings, assets, guest, slug }}
        />
      </main>
      <div {...behind}>
        <FloatingActions settings={settings} assets={assets} whatsapp={false} />
      </div>
    </div>
  );
}
