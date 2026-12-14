import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import AmbientBackground from './components/AmbientBackground';
import HomePage from './pages/HomePage';
import CaseStudyPage from './pages/CaseStudyPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <div className="w-full min-h-screen bg-[#06080F] text-zinc-100 font-sans relative overflow-x-hidden selection:bg-emerald-500/30 selection:text-white">
      <CustomCursor />
      <AmbientBackground />
      <ScrollManager />

      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/sfarmart" element={<CaseStudyPage slug="sfarmart" />} />
          <Route path="/projects/adpayon" element={<CaseStudyPage slug="adpayon" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}
