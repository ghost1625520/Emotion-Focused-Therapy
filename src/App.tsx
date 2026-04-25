// @ts-nocheck
import React, { Component, ErrorInfo } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { AboutAssociation } from './pages/AboutAssociation';
import { EftIntro } from './pages/EftIntro';
import { Milestones } from './pages/Milestones';
import { Courses } from './pages/Courses';
import { CourseDetail } from './pages/CourseDetail';
import { CertificationPath } from './pages/CertificationPath';
import { Trainers } from './pages/Trainers';
import { Membership } from './pages/Membership';
import { MemberDirectory } from './pages/MemberDirectory';
import { News } from './pages/News';
import { NewsDetail } from './pages/NewsDetail';
import { Privacy } from './pages/Privacy';
import { Resources } from './pages/Resources';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { Login } from './pages/Login';
import { MemberPortal } from './pages/MemberPortal';
import { MembershipApplication } from './pages/MembershipApplication';
import { Certificates } from './pages/Certificates';
import { ProfileSettings } from './pages/ProfileSettings';
import { MyOrders } from './pages/MyOrders';
import { MyCourses } from './pages/MyCourses';
import { DirectorySettings } from './pages/DirectorySettings';
import { Waitlist } from './pages/Waitlist';
import { InterestRegistration } from './pages/InterestRegistration';
import { MemberTerms } from './pages/MemberTerms';
import { RefundPolicy } from './pages/RefundPolicy';
import { DirectoryDisclaimer } from './pages/DirectoryDisclaimer';
import { Copyright } from './pages/Copyright';
import { Checkout } from './pages/Checkout';
import { GovernanceDirectory } from './pages/GovernanceDirectory';
import { CoursePlayer } from './pages/CoursePlayer';
import { ScrollToTop } from './components/ScrollToTop';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminReports } from './pages/admin/AdminReports';
import { ManageNews } from './pages/admin/ManageNews';
import { ManageCourses } from './pages/admin/ManageCourses';
import { ManageMembers } from './pages/admin/ManageMembers';
import { ManageFAQ } from './pages/admin/ManageFAQ';
import { ManageContent } from './pages/admin/ManageContent';
import { ManageTaxonomy } from './pages/admin/ManageTaxonomy';
import { ManageApplications } from './pages/admin/ManageApplications';
import { ManageUsers } from './pages/admin/ManageUsers';
import { SystemSettings } from './pages/admin/SystemSettings';
import ManageNewsletter from './pages/admin/ManageNewsletter';
import ManageAudit from './pages/admin/ManageAudit';
import { CertificatePrint } from './pages/CertificatePrint';
import { NotFound } from './pages/NotFound';

interface Props {
  children: React.ReactNode;
}
interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  state: State = {
    hasError: false,
    error: null,
    errorInfo: null
  };
  
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
    this.setState({ errorInfo });
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', background: '#ffebee', color: '#b71c1c', minHeight: '100vh', fontFamily: 'monospace' }}>
          <h2>Something went wrong (React crashed).</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            <summary>Click to show details</summary>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo && this.state.errorInfo.componentStack}
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/certificates/print/:certId" element={<CertificatePrint />} />
            <Route path="/admin/login" element={<AdminLogin />} />

            <Route path="/admin" element={<AdminLayout />}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="content" element={<ManageContent />} />
              <Route path="taxonomy" element={<ManageTaxonomy />} />
              <Route path="news" element={<ManageNews />} />
              <Route path="courses" element={<ManageCourses />} />
              <Route path="members" element={<ManageMembers />} />
              <Route path="applications" element={<ManageApplications />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="faq" element={<ManageFAQ />} />
              <Route path="newsletters" element={<ManageNewsletter />} />
              <Route path="audit" element={<ManageAudit />} />
              <Route path="users" element={<ManageUsers />} />
              <Route path="settings" element={<SystemSettings />} />
            </Route>

            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutAssociation />} />
              <Route path="/eft-intro" element={<EftIntro />} />
              <Route path="/milestones" element={<Milestones />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/course/:id" element={<CourseDetail />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/certification" element={<CertificationPath />} />
              <Route path="/find-therapist" element={<MemberDirectory />} />
              <Route path="/trainers" element={<Trainers />} />
              <Route path="/membership" element={<Membership />} />
              <Route path="/member-directory" element={<MemberDirectory />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:id" element={<NewsDetail />} />
              <Route path="/waitlist" element={<Waitlist />} />
              <Route path="/interest-registration" element={<InterestRegistration />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/policies/member-terms" element={<MemberTerms />} />
              <Route path="/policies/refund" element={<RefundPolicy />} />
              <Route path="/policies/directory-disclaimer" element={<DirectoryDisclaimer />} />
              <Route path="/policies/copyright" element={<Copyright />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/login" element={<Login />} />
              <Route path="/portal" element={<MemberPortal />} />
              <Route path="/portal/profile" element={<ProfileSettings />} />
              <Route path="/portal/orders" element={<MyOrders />} />
              <Route path="/portal/courses" element={<MyCourses />} />
              <Route path="/course/:id/player/:moduleId?" element={<CoursePlayer />} />
              <Route path="/portal/certificates" element={<Certificates />} />
              <Route path="/portal/membership" element={<Membership />} />
              <Route path="/portal/applications" element={<MembershipApplication />} />
              <Route path="/portal/directory-settings" element={<DirectorySettings />} />
              <Route path="/portal/governance-directory" element={<GovernanceDirectory />} />
              <Route path="/apply" element={<MembershipApplication />} />
              <Route path="/certificates" element={<Certificates />} />
              <Route path="/profile" element={<ProfileSettings />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Router>
      </ToastProvider>
    </ErrorBoundary>
  );
}

