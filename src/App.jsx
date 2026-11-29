import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Material from "./pages/material/Material";
import MaterialDetail from "./pages/material/MaterialDetail";
import PracticeQuiz from "./pages/material/PracticeQuiz";
import SafetyInduction from "./pages/practical/SafetyInduction";
import PracticalSchedules from "./pages/practical/PracticalSchedules";
import PracticalTeams from "./pages/practical/PracticalTeams";
import Guidebook from "./pages/practical/Guidebook";
import Workbook from "./pages/practical/Workbook";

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
          <Route path="/material/:materialId" element={<MaterialDetail />} />
          <Route path="/material/:materialId/quiz" element={<PracticeQuiz />} />
          <Route path="/safety-induction" element={<SafetyInduction />} />
          <Route path="/practical-schedules" element={<PracticalSchedules />} />
          <Route path="/practical-schedules/teams" element={<PracticalTeams />} />
          <Route path="/guidebook" element={<Guidebook />} />
          <Route path="/workbook" element={<Workbook />} />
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
