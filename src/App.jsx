import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";
import ParticleBackground3D from "./components/backgrounds/ParticleBackground3D";
import GalaxyStarsBackground from "./components/backgrounds/GalaxyStarsBackground";

// Import Pages
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";

// Component to scroll to top automatically when path changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black relative">
      {/* Scroll manager */}
      <ScrollToTop />

      {/* Ambient Cursor Glow Spotlight */}
      <div 
        className="pointer-events-none fixed inset-0 z-30 transition-all duration-300 hidden md:block"
        style={{
          background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(128, 255, 105, 0.04), transparent 80%)`
        }}
      />

      {/* Global Galaxy Starfield Background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <GalaxyStarsBackground />
      </div>

      {/* Global 3D Particle Background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <ParticleBackground3D />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;