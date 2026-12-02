import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Material from "./pages/material/Material";
import MaterialDetail from "./pages/material/MaterialDetail";
import PracticeQuiz from "./pages/material/PracticeQuiz";
import Scores from "./pages/results/Scores";
import Points from "./pages/results/Points";

// CMS belum punya login, jadi hanya ada di `npm run dev` atau build demo (Preview)
const CMS_ENABLED = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
const CmsPracticalNeeds = CMS_ENABLED ? lazy(() => import("./pages/admin/CmsPracticalNeeds")) : null;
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
  const { pathname } = useLocation();

  // CMS punya kerangka sendiri, tanpa navbar dan footer praktikan
  if (CMS_ENABLED && pathname.startsWith("/admin")) {
    return (
      <Suspense fallback={<p>Loading…</p>}>
        <Routes>
          <Route path="/admin/practical-needs" element={<CmsPracticalNeeds />} />
        </Routes>
      </Suspense>
    );
  }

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
          <Route path="/scores" element={<Scores />} />
          <Route path="/points" element={<Points />} />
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
