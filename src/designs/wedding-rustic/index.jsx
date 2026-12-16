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
import './rustic.css';

// Same section types as the classic wedding design (the shared contract), so
// switching an event's design never loses content. Shared sections get the
// kraft / wood look from rustic.css, scoped to `.design-rustic`.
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
  return (
    <div className="design-rustic text-ink overflow-x-hidden">
      <main>
        <SectionRenderer
          sections={sections}
          registry={weddingRusticRegistry}
          context={{ settings, assets, guest, slug }}
        />
      </main>
      <FloatingActions settings={settings} assets={assets} />
    </div>
  );
}
