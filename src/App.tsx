import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ScrollManager } from './components/layout/PageTransition';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const MemberPage = lazy(() =>
  import('./pages/MemberPage').then((m) => ({ default: m.MemberPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#060608]">
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#9a9aa6] uppercase">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d4c4a8]" />
        <span>Loading Team Synapz</span>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteFallback />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/team/:slug" element={<MemberPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <div className="relative min-h-screen bg-[#060608] text-[#f4f4f6]">
          {/* Subtle architectural film grain */}
          <div
            aria-hidden="true"
            className="grain-overlay pointer-events-none fixed inset-0 z-50 opacity-[0.028]"
          />
          <Navbar />
          <AnimatedRoutes />
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
