import SectionRenderer from '../../core/SectionRenderer.jsx';
import FloatingActions from '../shared/FloatingActions.jsx';
import { RsvpSection } from '../shared/Rsvp.jsx';
import {
  AccommodationSection,
  CountdownSection,
  DresscodeSection,
  FaqSection,
  GallerySection,
  GiftRegistrySection,
  GodparentsSection,
  QuoteSection,
  SocialWallSection,
  TimelineSection,
  TransportationSection,
  VideoSection,
} from '../shared/sections.jsx';
import {
  CeremonySection,
  CourtSection,
  FooterSection,
  HeroSection,
  ParentsSection,
  ReceptionSection,
  StorySection,
} from './sections.jsx';

// Section `type` → component. Types missing here are skipped by SectionRenderer.
export const xvRegistry = {
  hero: HeroSection,
  countdown: CountdownSection,
  story: StorySection,
  parents: ParentsSection,
  godparents: GodparentsSection,
  quote: QuoteSection,
  ceremony: CeremonySection,
  reception: ReceptionSection,
  court: CourtSection,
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

export default function XvDesign({ invitation, guest, slug }) {
  const { sections, settings, assets } = invitation;
  return (
    <div className="bg-base text-ink overflow-x-hidden">
      <main>
        <SectionRenderer
          sections={sections}
          registry={xvRegistry}
          context={{ settings, assets, guest, slug }}
        />
      </main>
      <FloatingActions settings={settings} assets={assets} />
    </div>
  );
}
