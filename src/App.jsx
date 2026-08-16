import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/NavBar/Navbar";
import Hero from "./components/Hero/Hero";
import ParticlesBackground from "./components/ParticlesBackground";
import About from "./components/About/About";
import Project from "./components/Projects/Project";
import MyWork from "./components/MyWork/MyWork";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import TechStack from "./components/TechStack/TechStack";

import AllProjects from "./components/AllProjects/AllProjects";

/* ================= SCROLL TO TOP HELPER ================= */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

/* ================= HOME ================= */

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <MyWork />
      <Project />
      <Contact />
      <Footer />
    </>
  );
};


/* ================= APP ================= */

const App = () => {
  return (
    <BrowserRouter>

      {/* Forces page to top on every route change */}
      <ScrollToTop />

      {/* Background stays across both pages */}
      <ParticlesBackground />

      <Routes>

        {/* Main Portfolio */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* All Projects Page */}
        <Route
          path="/projects"
          element={<AllProjects />}
        />

      </Routes>

    </BrowserRouter>
  );
};

export default App;