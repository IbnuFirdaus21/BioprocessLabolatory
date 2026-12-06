// Penjaga halaman CMS. DEMO: hanya memeriksa ada tidaknya sesi demo di browser, bukan keamanan.
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { sesiAktif } from "../../services/authService";

function RequireAuth() {
  const location = useLocation();
  if (!sesiAktif()) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}

export default RequireAuth;
