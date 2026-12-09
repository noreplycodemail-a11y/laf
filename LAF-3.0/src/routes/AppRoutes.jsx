import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import RegistrationPage from '../pages/RegistrationPage';
import Registration from '../pages/Registration';
// import NotFound from '../pages/Notfound';


// Route-level Code Splitting for secondary pages
const About = lazy(() => import('../pages/About'));
const TeamPage = lazy(() => import('../pages/TeamPage'));
const ParticipatePage = lazy(() => import('../pages/ParticipatePage'));
const HighlightPage = lazy(() => import('../pages/HighlightPage'));
const GalleryPage = lazy(() => import('../pages/GalleryPage'));
const LocationPage = lazy(() => import('../pages/LocationPage'));
const PrePublicityPage = lazy(() => import('../pages/PrePublicityPage'));
const VisitorsProfilePage = lazy(() => import('../pages/VisitorsProfilePage'));
const OpportunitiesPage = lazy(() => import('../pages/OpportunitiesPage'));
const AgendaPage = lazy(() => import('../pages/AgendaPage'));
const CommitteesPage = lazy(() => import('../pages/CommitteesPage'));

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
        <Route path="/about" element={<About/>} />
        <Route path="/highlights" element={<HighlightPage />} />
        <Route path="/agenda" element={<AgendaPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/location" element={<LocationPage />} />
        <Route path="/participate" element={<ParticipatePage />} />
        <Route path="/participation" element={<ParticipatePage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/team/:submenu" element={<TeamPage />} />
        <Route path="/committees" element={<CommitteesPage />} />
        <Route path="/pre-publicity" element={<PrePublicityPage />} />
        <Route path="/outreach" element={<PrePublicityPage />} />
        <Route path="/visitors-profile" element={<VisitorsProfilePage />} />
        <Route path="/visitor-profile" element={<VisitorsProfilePage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route path="/bouquet-of-opportunities" element={<OpportunitiesPage />} />
        {/* <Route path="/register" element={<RegistrationPage />} /> */}
        <Route path="/register" element={<Registration />} />
        <Route path="/register-page" element={<RegistrationPage />} />
        {/* <Route path="*" element={<NotFound/>} /> */}
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
