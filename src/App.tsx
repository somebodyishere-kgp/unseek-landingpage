import React, { useEffect, Suspense } from 'react';
import Lenis from 'lenis';
import { Routes, Route, useLocation } from 'react-router-dom';
import { GrainOverlay } from './components/Effects/GrainOverlay';
import { CustomCursor } from './components/UI/CustomCursor';
import { Navbar } from './components/UI/Navbar';
import { Footer } from './components/UI/Footer';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Privacy = React.lazy(() => import('./pages/Privacy'));
const Blog = React.lazy(() => import('./pages/Blog'));

function App() {
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <main className="font-sans antialiased text-foudre-black selection:bg-foudre-magenta selection:text-foudre-white bg-foudre-cream min-h-screen w-full overflow-clip">
      <GrainOverlay />
      <CustomCursor />
      <Navbar />
      
      <Suspense fallback={<div className="min-h-screen bg-foudre-cream flex items-center justify-center font-display text-4xl animate-pulse uppercase italic">Seeking...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
        <Analytics />
        <SpeedInsights />
      </Suspense>

      <Footer />
    </main>
  );
}

export default App;
