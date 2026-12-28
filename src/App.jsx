import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import React, { useState, useEffect, lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import AnimatedBackground from "./components/Background";
import { AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import { ThemeProvider } from "./context/ThemeContext";

const Portofolio = lazy(() => import("./Pages/Portofolio"));
const ContactPage = lazy(() => import("./Pages/Contact"));
const ProjectDetails = lazy(() => import("./components/ProjectDetail"));
const WelcomeScreen = lazy(() => import("./Pages/WelcomeScreen"));
const Login = lazy(() => import("./Pages/Login"));
const Dashboard = lazy(() => import("./Pages/Dashboard"));
const NotFoundPage = lazy(() => import("./Pages/404"));
const GistexRfidDemoHost = lazy(() => import("./demos/gistex-rfid/GistexRfidDemoHost"));
const CaffeLabsMobileDemo = lazy(() => import("./demos/coffe-labs/CaffeLabsMobileDemo"));
const GrowthMobileDemo = lazy(() => import("./demos/growth-mobile/GrowthMobileDemo"));

const LandingPage = ({ showWelcome, setShowWelcome }) => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!showWelcome && hash) {
      const target = document.querySelector(hash);
      if (target) {
        const top = target.offsetTop - 90;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    }
  }, [showWelcome, hash]);

  return (
    <>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <Suspense fallback={null}>
            <WelcomeScreen onLoadingComplete={() => setShowWelcome(false)} />
          </Suspense>
        )}
      </AnimatePresence>

      {!showWelcome && (
        <div className="relative z-10 portfolio-shell">
          <Navbar />
          <Home />
          <About />
          <Suspense fallback={<div className="min-h-screen bg-transparent" />}>
            <Portofolio />
          </Suspense>
          <Suspense fallback={null}>
            <ContactPage />
          </Suspense>
          <Footer />
        </div>
      )}
    </>
  );
};

const ProjectPageLayout = () => (
  <div className="relative z-10 portfolio-shell">
    <Navbar />
    <Suspense fallback={<div className="min-h-screen bg-transparent" />}>
      <ProjectDetails />
    </Suspense>
    <Footer />
  </div>
);

function App() {
  const skipOnQuery =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("skipWelcome") === "1";
  const [showWelcome, setShowWelcome] = useState(!skipOnQuery);

  return (
    <ThemeProvider>
      <HelmetProvider>
        <div className="pointer-events-none">
          <AnimatedBackground />
        </div>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <LandingPage
                  showWelcome={showWelcome}
                  setShowWelcome={setShowWelcome}
                />
              }
            />
            <Route path="/project/:slug" element={<ProjectPageLayout />} />
            <Route
              path="/demo/gistex-rfid"
              element={
                <Suspense
                  fallback={
                    <div className="min-h-screen bg-[#090A0F] text-[#F4F4F6] flex items-center justify-center text-sm">
                      Memuat Gistex Monitoring System Demo...
                    </div>
                  }
                >
                  <GistexRfidDemoHost />
                </Suspense>
              }
            />
            <Route
              path="/demo/coffe-labs"
              element={
                <Suspense
                  fallback={
                    <div className="min-h-screen bg-[#090A0F] text-[#F4F4F6] flex items-center justify-center text-sm">
                      Memuat Caffee Labs Mobile Simulator...
                    </div>
                  }
                >
                  <CaffeLabsMobileDemo />
                </Suspense>
              }
            />
            <Route
              path="/demo/growth-mobile"
              element={
                <Suspense
                  fallback={
                    <div className="min-h-screen bg-[#090A0F] text-[#F4F4F6] flex items-center justify-center text-sm">
                      Memuat GROWTH Mobile Simulator...
                    </div>
                  }
                >
                  <GrowthMobileDemo />
                </Suspense>
              }
            />
            <Route
              path="/login"
              element={
                <Suspense fallback={null}>
                  <Login />
                </Suspense>
              }
            />
            <Route
              path="/dashboard/*"
              element={
                <ProtectedRoute>
                  <Suspense fallback={null}>
                    <Dashboard />
                  </Suspense>
                </ProtectedRoute>
              }
            />
            <Route
              path="*"
              element={
                <Suspense fallback={null}>
                  <NotFoundPage />
                </Suspense>
              }
            />
          </Routes>
        </BrowserRouter>
      </HelmetProvider>
    </ThemeProvider>
  );
}

export default App;
