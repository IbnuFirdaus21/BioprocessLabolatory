import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Material from "./pages/Material";
import SafetyInduction from "./pages/SafetyInduction";
import PracticalDocument from "./pages/PracticalDocument";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

function AppContent() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/material" element={<Material />} />
          <Route path="/safety-induction" element={<SafetyInduction />} />
          <Route
            path="/practical-schedules"
            element={<PracticalDocument key="schedules" category="schedules" />}
          />
          <Route
            path="/practical-schedules/teams"
            element={<PracticalDocument key="teams" category="teams" />}
          />
          <Route
            path="/guidebook"
            element={<PracticalDocument key="guidebook" category="guidebook" />}
          />
          <Route
            path="/workbook"
            element={<PracticalDocument key="workbook" category="workbook" />}
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
