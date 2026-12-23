import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home';
// import RegistrationPage from '../pages/RegistrationPage';
import Registration from '../pages/Registration';
import LAAMembership from '../pages/LAAMembership';
// import NotFound from '../pages/Notfound';


// Route-level Code Splitting for secondary pages
const About = lazy(() => import('../pages/About'));
const PresidentsMessagePage = lazy(() => import('../pages/PresidentsMessagePage'));
const TeamPage = lazy(() => import('../pages/TeamPage'));
const ConvenorsPage = lazy(() => import('../pages/team/ConvenorsPage'));
const CuratorsPage = lazy(() => import('../pages/team/CuratorsPage'));
const CuratorialDirectorsPage = lazy(() => import('../pages/team/CuratorialDirectorsPage'));
const CoordinatorsPage = lazy(() => import('../pages/team/CoordinatorsPage'));
const JointCoordinatorsPage = lazy(() => import('../pages/team/JointCoordinatorsPage'));
const CorporateCommitteeTeamPage = lazy(() => import('../pages/team/CorporateCommitteeTeamPage'));
const SupportingOrganizationsPage = lazy(() => import('../pages/team/SupportingOrganizationsPage'));
const ParticipatePage = lazy(() => import('../pages/ParticipatePage'));
const HighlightPage = lazy(() => import('../pages/HighlightPage'));
const CompetitionPage = lazy(() => import('../pages/CompetitionPage'));
const GalleryPage = lazy(() => import('../pages/GalleryPage'));
const LocationPage = lazy(() => import('../pages/LocationPage'));
const PrePublicityPage = lazy(() => import('../pages/PrePublicityPage'));
const VisitorsProfilePage = lazy(() => import('../pages/VisitorsProfilePage'));
const OpportunitiesPage = lazy(() => import('../pages/OpportunitiesPage'));
const AgendaPage = lazy(() => import('../pages/AgendaPage'));
// const CommitteesPage = lazy(() => import('../pages/CommitteesPage'));
const MentorsAndPatronsPage = lazy(() => import('../pages/committees/MentorsAndPatronsPage'));
const OfficeBearersPage = lazy(() => import('../pages/committees/OfficeBearersPage'));
const ExecutiveCommitteePage = lazy(() => import('../pages/committees/ExecutiveCommitteePage'));
const IntellectCouncilPage = lazy(() => import('../pages/committees/IntellectCouncilPage'));
const LaaCommunityPage = lazy(() => import('../pages/committees/LaaCommunityPage'));

// Fallback loader while route chunk is loading
const PageFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF8F5]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-[#B77A27] border-t-transparent animate-spin" />
      <span className="text-xs font-mono tracking-widest text-[#B77A27] uppercase font-bold">
        Loading...
      </span>
    </div>
  </div>
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/presidents-message" element={<PresidentsMessagePage />} />
        <Route path="/highlights" element={<HighlightPage />} />
        <Route path="/competition" element={<CompetitionPage />} />
        <Route path="/agenda" element={<AgendaPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<LocationPage />} />
        <Route path="/location" element={<Navigate to="/contact" replace />} />
        <Route path="/participate" element={<ParticipatePage />} />
        <Route path="/participation" element={<ParticipatePage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/team/convenors" element={<ConvenorsPage />} />
        <Route path="/team/curators" element={<CuratorsPage />} />
        <Route path="/team/curatorial-directors" element={<CuratorialDirectorsPage />} />
        <Route path="/team/coordinators" element={<CoordinatorsPage />} />
        <Route path="/team/joint-coordinators" element={<JointCoordinatorsPage />} />
        <Route path="/team/corporate-committee" element={<CorporateCommitteeTeamPage />} />
        <Route path="/team/supporting-organizations" element={<SupportingOrganizationsPage />} />
        {/* <Route path="/committees" element={<CommitteesPage />} /> */}
        <Route path="/committees/mentors-and-patrons" element={<MentorsAndPatronsPage />} />
        <Route path="/committees/office-bearers" element={<OfficeBearersPage />} />
        <Route path="/committees/executive-committee" element={<ExecutiveCommitteePage />} />
        <Route path="/committees/intellect-council" element={<IntellectCouncilPage />} />
        <Route path="/committees/laa-community" element={<LaaCommunityPage />} />
        <Route path="/pre-publicity" element={<PrePublicityPage />} />
        <Route path="/outreach" element={<PrePublicityPage />} />
        <Route path="/visitors-profile" element={<VisitorsProfilePage />} />
        <Route path="/visitor-profile" element={<VisitorsProfilePage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route path="/bouquet-of-opportunities" element={<OpportunitiesPage />} />
        {/* <Route path="/register" element={<RegistrationPage />} /> */}
        <Route path="/register" element={<Registration />} />
        {/* <Route path="/register-page" element={<RegistrationPage />} /> */}
        {/* <Route path="*" element={<NotFound/>} /> */}
        <Route
          path="/laa-membership"
          element={<LAAMembership />}
        />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
