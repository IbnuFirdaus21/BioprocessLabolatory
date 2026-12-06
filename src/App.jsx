import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Material from "./pages/material/Material";
import MaterialDetail from "./pages/material/MaterialDetail";
import PracticeQuiz from "./pages/material/PracticeQuiz";
import Scores from "./pages/results/Scores";
import Points from "./pages/results/Points";
import SafetyInduction from "./pages/practical/SafetyInduction";
import PracticalSchedules from "./pages/practical/PracticalSchedules";
import PracticalTeams from "./pages/practical/PracticalTeams";
import Guidebook from "./pages/practical/Guidebook";
import Workbook from "./pages/practical/Workbook";

// CMS memakai login DEMO (bukan keamanan), jadi hanya ada di `npm run dev` atau build demo (Preview)
const CMS_ENABLED = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
const cms = (load) => (CMS_ENABLED ? lazy(load) : null);
const RequireAuth = cms(() => import("./components/admin/RequireAuth"));
const CmsLogin = cms(() => import("./pages/admin/CmsLogin"));
const CmsForgotPassword = cms(() => import("./pages/admin/CmsForgotPassword"));
const CmsPracticalNeeds = cms(() => import("./pages/admin/CmsPracticalNeeds"));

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
          <Route path="/admin" element={<Navigate to="/admin/practical-needs" replace />} />
          <Route path="/admin/login" element={<CmsLogin />} />
          <Route path="/admin/forgot-password" element={<CmsForgotPassword />} />
          <Route element={<RequireAuth />}>
            <Route path="/admin/practical-needs" element={<CmsPracticalNeeds />} />
          </Route>
          <Route path="*" element={<Navigate to="/admin/practical-needs" replace />} />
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
