import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AboutPage from "./pages/AboutPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import BlogPage from "./pages/BlogPage";
import CareerDetailPage from "./pages/CareerDetailPage";
import CareersPage from "./pages/CareersPage";
import CaseStudiesPage from "./pages/CaseStudiesPage";
import CaseStudyDetailPage from "./pages/CaseStudyDetailPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import ServicesPage from "./pages/ServicesPage";
import TechDomainsPage from "./pages/TechDomainsPage";
import TermsPage from "./pages/TermsPage";
import AiSolutionsPage from "./pages/services/AiSolutionsPage";
import CloudDevOpsPage from "./pages/services/CloudDevOpsPage";
import CybersecurityPage from "./pages/services/CybersecurityPage";
import DataAnalyticsPage from "./pages/services/DataAnalyticsPage";
import MobileDevelopmentPage from "./pages/services/MobileDevelopmentPage";
import QaTestingPage from "./pages/services/QaTestingPage";
import SapCloudPage from "./pages/services/SapCloudPage";
import WebDevelopmentPage from "./pages/services/WebDevelopmentPage";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<ServicesPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/web-development" element={<WebDevelopmentPage />} />
        <Route
          path="/services/mobile-development"
          element={<MobileDevelopmentPage />}
        />
        <Route path="/services/cloud-devops" element={<CloudDevOpsPage />} />
        <Route path="/services/sap-cloud" element={<SapCloudPage />} />
        <Route path="/services/ai-solutions" element={<AiSolutionsPage />} />
        <Route path="/services/data-analytics" element={<DataAnalyticsPage />} />
        <Route path="/services/cybersecurity" element={<CybersecurityPage />} />
        <Route path="/services/qa-testing" element={<QaTestingPage />} />
        <Route path="/integrations" element={<TechDomainsPage />} />
        <Route path="/tech-domains" element={<TechDomainsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/case-study" element={<CaseStudiesPage />} />
        <Route path="/case-study/:slug" element={<CaseStudyDetailPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/careers/:slug" element={<CareerDetailPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/term-and-condition" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
