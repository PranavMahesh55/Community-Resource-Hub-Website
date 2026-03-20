import { Hero } from '../components/Hero';
import { FeaturedResources } from '../components/FeaturedResources';
import { UpcomingEvents } from '../components/UpcomingEvents';
import { QuickLinks } from '../components/QuickLinks';
import { InfoSection } from '../components/InfoSection';
import { VolunteerSection } from '../components/VolunteerSection';
import { GuidedHelper } from '../components/GuidedHelper';
import { CommunityNavigator } from '../components/CommunityNavigator';
import { AboutUsSection } from '../components/AboutUsSection';

export function Home() {
  return (
    <>
      <Hero />
      <AboutUsSection />
      <CommunityNavigator />
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GuidedHelper />
        </div>
      </section>
      <FeaturedResources />
      <QuickLinks />
      <InfoSection />
      <VolunteerSection />
      <UpcomingEvents />
    </>
  );
}
