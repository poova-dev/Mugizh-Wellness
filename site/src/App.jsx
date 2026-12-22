import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Preloader from './components/Preloader';
import ScrollReveal from './components/ScrollReveal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import TherapyPage from './pages/TherapyPage';
import SchoolsPage from './pages/SchoolsPage';
import ProgrammesPage from './pages/ProgrammesPage';
import ResourcesPage from './pages/ResourcesPage';
import BookConsultationPage from './pages/BookConsultationPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <ScrollReveal />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/child-development-therapy" element={<TherapyPage />} />
          <Route path="/for-schools" element={<SchoolsPage />} />
          <Route path="/programmes" element={<ProgrammesPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/book-consultation" element={<BookConsultationPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
