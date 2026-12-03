import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { ROLES } from '@ayush-portal/shared';

import { LandingPage } from './pages/LandingPage';

// Public Pages
const LoginPage = lazy(() => import('./pages/LoginPage').then((module) => ({ default: module.LoginPage })));
const RegisterPage = lazy(() => import('./pages/RegisterPage').then((module) => ({ default: module.RegisterPage })));
const PublicPortfolioPage = lazy(() => import('./pages/PublicPortfolioPage').then((module) => ({ default: module.PublicPortfolioPage })));
const MessagesPage = lazy(() => import('./pages/common/MessagesPage').then((module) => ({ default: module.MessagesPage })));

// Student Pages
const StudentDashboard = lazy(() => import('./pages/student/StudentDashboard').then((module) => ({ default: module.StudentDashboard })));
const StudentProfilePage = lazy(() => import('./pages/student/StudentProfilePage').then((module) => ({ default: module.StudentProfilePage })));
const SkillAssessmentPage = lazy(() => import('./pages/student/SkillAssessmentPage').then((module) => ({ default: module.SkillAssessmentPage })));
const CodingAssessmentPage = lazy(() => import('./pages/student/CodingAssessmentPage').then((module) => ({ default: module.CodingAssessmentPage })));
const CareerRoleGapPage = lazy(() => import('./pages/student/CareerRoleGapPage').then((module) => ({ default: module.CareerRoleGapPage })));
const OpportunitiesPage = lazy(() => import('./pages/student/OpportunitiesPage').then((module) => ({ default: module.OpportunitiesPage })));
const MyApplicationsPage = lazy(() => import('./pages/student/MyApplicationsPage').then((module) => ({ default: module.MyApplicationsPage })));
const StudentProjectsPage = lazy(() => import('./pages/student/StudentProjectsPage').then((module) => ({ default: module.StudentProjectsPage })));
const StudentEventsPage = lazy(() => import('./pages/student/StudentEventsPage').then((module) => ({ default: module.StudentEventsPage })));
const AlumniDirectoryPage = lazy(() => import('./pages/student/AlumniDirectoryPage').then((module) => ({ default: module.AlumniDirectoryPage })));
const PortfolioPage = lazy(() => import('./pages/student/PortfolioPage').then((module) => ({ default: module.PortfolioPage })));

// Academician Pages
const AcademicianDashboard = lazy(() => import('./pages/academician/AcademicianDashboard').then((module) => ({ default: module.AcademicianDashboard })));
const AcademicianOpportunitiesPage = lazy(() => import('./pages/academician/AcademicianOpportunitiesPage').then((module) => ({ default: module.AcademicianOpportunitiesPage })));
const MentorshipManagementPage = lazy(() => import('./pages/academician/MentorshipManagementPage').then((module) => ({ default: module.MentorshipManagementPage })));
const FacultyProfilePage = lazy(() => import('./pages/academician/FacultyProfilePage').then((module) => ({ default: module.FacultyProfilePage })));

// Industry Pages
const IndustryDashboard = lazy(() => import('./pages/industry/IndustryDashboard').then((module) => ({ default: module.IndustryDashboard })));
const PostOpportunityPage = lazy(() => import('./pages/industry/PostOpportunityPage').then((module) => ({ default: module.PostOpportunityPage })));
const ApplicantReviewPage = lazy(() => import('./pages/industry/ApplicantReviewPage').then((module) => ({ default: module.ApplicantReviewPage })));
const CompanyProfilePage = lazy(() => import('./pages/industry/CompanyProfilePage').then((module) => ({ default: module.CompanyProfilePage })));

// Admin Pages
const InstitutionDashboard = lazy(() => import('./pages/admin/InstitutionDashboard').then((module) => ({ default: module.InstitutionDashboard })));
const PlacementStatsPage = lazy(() => import('./pages/admin/PlacementStatsPage').then((module) => ({ default: module.PlacementStatsPage })));
const CurriculumGapRadarPage = lazy(() => import('./pages/admin/CurriculumGapRadarPage').then((module) => ({ default: module.CurriculumGapRadarPage })));
const RosterPage = lazy(() => import('./pages/admin/RosterPage').then((module) => ({ default: module.RosterPage })));
const InstitutionSettingsPage = lazy(() => import('./pages/admin/InstitutionSettingsPage').then((module) => ({ default: module.InstitutionSettingsPage })));
const IndustryIntelligencePage = lazy(() => import('./pages/admin/IndustryIntelligencePage').then((module) => ({ default: module.IndustryIntelligencePage })));

// Alumni Pages
const AlumniDashboard = lazy(() => import('./pages/alumni/AlumniDashboard').then((module) => ({ default: module.AlumniDashboard })));

export function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-600 selection:text-white">
          <Navbar />
          <main className="flex-1 page-main">
            <Suspense fallback={<p role="status" className="p-6 text-sm text-slate-600">Loading page…</p>}>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/portfolio/:slug" element={<PublicPortfolioPage />} />
                <Route path="/messages" element={<MessagesPage />} />

                {/* Student Routes */}
                <Route element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]} />}>
                  <Route path="/student/dashboard" element={<StudentDashboard />} />
                  <Route path="/student/profile" element={<StudentProfilePage />} />
                  <Route path="/student/assessment" element={<SkillAssessmentPage />} />
                  <Route path="/student/coding" element={<CodingAssessmentPage />} />
                  <Route path="/student/career-gaps" element={<CareerRoleGapPage />} />
                  <Route path="/student/opportunities" element={<OpportunitiesPage />} />
                  <Route path="/student/applications" element={<MyApplicationsPage />} />
                  <Route path="/student/projects" element={<StudentProjectsPage />} />
                  <Route path="/student/portfolio" element={<PortfolioPage />} />
                  <Route path="/student/events" element={<StudentEventsPage />} />
                  <Route path="/student/alumni" element={<AlumniDirectoryPage />} />
                </Route>

                {/* Academician Routes */}
                <Route element={<ProtectedRoute allowedRoles={[ROLES.ACADEMICIAN]} />}>
                  <Route path="/academician/dashboard" element={<AcademicianDashboard />} />
                  <Route path="/academician/opportunities" element={<AcademicianOpportunitiesPage />} />
                  <Route path="/academician/mentorship" element={<MentorshipManagementPage />} />
                  <Route path="/academician/profile" element={<FacultyProfilePage />} />
                </Route>

                {/* Industry Routes */}
                <Route element={<ProtectedRoute allowedRoles={[ROLES.INDUSTRY]} />}>
                  <Route path="/industry/dashboard" element={<IndustryDashboard />} />
                  <Route path="/industry/post" element={<PostOpportunityPage />} />
                  <Route path="/industry/applicants" element={<ApplicantReviewPage />} />
                  <Route path="/industry/company-profile" element={<CompanyProfilePage />} />
                </Route>

                {/* Institution Admin Routes */}
                <Route element={<ProtectedRoute allowedRoles={[ROLES.INSTITUTION_ADMIN]} />}>
                  <Route path="/admin/dashboard" element={<InstitutionDashboard />} />
                  <Route path="/admin/placement-stats" element={<PlacementStatsPage />} />
                  <Route path="/admin/curriculum-gap" element={<CurriculumGapRadarPage />} />
                  <Route path="/admin/industry-intelligence" element={<IndustryIntelligencePage />} />
                  <Route path="/admin/roster" element={<RosterPage />} />
                  <Route path="/admin/settings" element={<InstitutionSettingsPage />} />
                </Route>

                {/* Alumni Routes */}
                <Route element={<ProtectedRoute allowedRoles={[ROLES.ALUMNI]} />}>
                  <Route path="/alumni/dashboard" element={<AlumniDashboard />} />
                </Route>

                {/* Catch-all */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
