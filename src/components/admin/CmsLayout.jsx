// Kerangka halaman CMS: bar atas, menu samping, isi
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/icons/icon.png";
import NotificationBell from "./NotificationBell";
import { useCmsText } from "../../hooks/useCmsText";
import { keluar } from "../../services/authService";
import "./Cms.css";
import "./CmsForms.css";

const MENU = [
  ["practicalNeeds", "/admin/practical-needs"],
  ["material", "/admin/material"],
  ["ai", "/admin/ai-assistant"],
  ["scores", "/admin/scores"],
  ["pageEditor", "/admin/page-editor"],
];
const MENU_BOTTOM = [
  ["settings", "/admin/settings"],
  ["help", "/admin/help"],
  ["log", "/admin/log"],
];

function CmsLayout({ children }) {
  const t = useCmsText();
  const navigate = useNavigate();

  const link = ([key, to]) => (
    <NavLink key={key} to={to} className={({ isActive }) => `cms-menu-item${isActive ? " is-active" : ""}`}>
      {t(key)}
    </NavLink>
  );

  async function logout() {
    await keluar();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="cms">
      <meta name="robots" content="noindex" />

      <header className="cms-top">
        <img src={logo} alt="" />
        <span className="cms-brand">Bioprocess Laboratory</span>
        <span className="cms-tag">CMS Admin</span>
        <NotificationBell />
      </header>

      <p className="cms-warning" role="note">
        Prototype: demo sign-in only (not secure), and changes are lost when the page is reloaded.
      </p>

      <div className="cms-body">
        <nav className="cms-menu" aria-label="CMS menu">
          <p className="cms-menu-label">{t("menu")}</p>
          {MENU.map(link)}
          <div className="cms-menu-bottom">
            {MENU_BOTTOM.map(link)}
            <button type="button" className="cms-menu-item cms-menu-button" onClick={logout}>
              {t("logout")}
            </button>
          </div>
        </nav>
        <div className="cms-content">{children}</div>
      </div>
    </div>
  );
}

export default CmsLayout;
