import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import TopNav from './components/layout/TopNav';
import Footer from './components/layout/Footer';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ExperiencePage from './pages/ExperiencePage';
import ArticlesPage from './pages/ArticlesPage';
import BooksPage from './pages/BooksPage';
import { DownloadsPage, OtherPage, NotFoundPage } from './pages/ResourcePages';
import { AiResourcesPage, AiNewsPage } from './pages/AiPages';
import ContactPage from './pages/ContactPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
    >
      Skip to content
    </a>
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<AboutPage />} />
          <Route path="/about/skills" element={<SkillsPage />} />
          <Route path="/about/experience" element={<ExperiencePage />} />
          <Route path="/publications/articles" element={<ArticlesPage />} />
          <Route path="/publications/books" element={<BooksPage />} />
          <Route path="/downloads" element={<DownloadsPage />} />
          <Route path="/ai/resources" element={<AiResourcesPage />} />
          <Route path="/ai/news" element={<AiNewsPage />} />
          <Route path="/other" element={<OtherPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Addresses used by the previous version of the site */}
          <Route path="/about" element={<Navigate to="/" replace />} />
          <Route path="/ai" element={<Navigate to="/ai/resources" replace />} />
          <Route path="/skills" element={<Navigate to="/about/skills" replace />} />
          <Route path="/experience" element={<Navigate to="/about/experience" replace />} />
          <Route path="/publications" element={<Navigate to="/publications/articles" replace />} />
          <Route path="/articles" element={<Navigate to="/publications/articles" replace />} />
          <Route path="/books" element={<Navigate to="/publications/books" replace />} />
          <Route path="/book" element={<Navigate to="/publications/books" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </BrowserRouter>
);

export default App;
