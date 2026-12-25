import HeroSection from '../components/HomeComponents/HeroSection';
import AboutSection from '../components/HomeComponents/AboutSection';
import HighlightsSection from '../components/HomeComponents/HighlightsSection';
import AgendaSection from '../components/HomeComponents/AgendaSection';
import PrePublicitySection from '../components/HomeComponents/PrePublicitySection';
import VisitorsProfileSection from '../components/HomeComponents/VisitorsProfileSection';
import OpportunitiesSection from '../components/HomeComponents/OpportunitiesSection';
import TeamPage from './TeamPage';
import SupportingOrganizationsSection from '../components/HomeComponents/SupportingOrganizationsSection';
import LastEventGlanceSection from '../components/HomeComponents/LastEventGlanceSection';
import AboutLAASection from '../components/HomeComponents/AboutLAASection';
import LafInMediaSection from '../components/HomeComponents/LafInMediaSection';
import BrandShowcase from '../components/HomeComponents/BrandShowcase';
import LocationLayoutSection from '../components/HomeComponents/LocationLayoutSection';
import VenueAccommodationSection from '../components/HomeComponents/VenueAccommodationSection';
import GetInTouchSection from '../components/HomeComponents/GetInTouchSection';
import LAFHistory from '../components/HomeComponents/LAFHistory';
import CorporateCommitteePage from '../components/HomeComponents/CorporateCommitteePage';
// import RegistrationModal from '../components/HomeComponents/RegistrationModal';

const Home = () => {
  return (
    <div className="w-full">
      
      <HeroSection />
      <AboutSection />
      <LAFHistory />
      <HighlightsSection />
      <AgendaSection />
      <OpportunitiesSection />
      <PrePublicitySection />
      <VisitorsProfileSection />
      <TeamPage isEmbedded={true} />
      <CorporateCommitteePage isEmbedded={true} />
      <SupportingOrganizationsSection />
      <AboutLAASection />
      <LastEventGlanceSection />
      <LafInMediaSection />
      <BrandShowcase />
      <LocationLayoutSection />
      <VenueAccommodationSection />
      <div id="get-in-touch" className="scroll-mt-28">
        <GetInTouchSection />
      </div>
      {/* <RegistrationModal /> */}
    </div>
  );
};

export default Home;