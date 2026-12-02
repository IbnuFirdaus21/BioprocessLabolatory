// Kerangka halaman CMS: bar atas, menu samping, isi
import { Link } from "react-router-dom";
import logo from "../../assets/icons/icon.png";
import "./Cms.css";

const SOON = ["Material", "Belajar AI", "Scores and Points", "Page Editor"];
const SOON_BOTTOM = ["Help & Support", "Log", "Log out"];

const disabledItem = (label) => (
  <span key={label} className="cms-menu-item is-disabled" aria-disabled="true" title="Not built yet">
    {label}
  </span>
);

function CmsLayout({ children }) {
  return (
    <div className="cms">
      <meta name="robots" content="noindex" />

      <header className="cms-top">
        <img src={logo} alt="" />
        <span className="cms-brand">Bioprocess Laboratory</span>
        <span className="cms-tag">CMS Admin</span>
        <Link to="/practical-schedules" className="cms-view">View student page</Link>
      </header>

      <p className="cms-warning" role="note">
        Prototype: no login yet, and changes are lost when the page is reloaded.
      </p>

      <div className="cms-body">
        <nav className="cms-menu" aria-label="CMS menu">
          <p className="cms-menu-label">MENU</p>
          <span className="cms-menu-item is-active" aria-current="page">Practical Needs</span>
          {SOON.map(disabledItem)}
          <div className="cms-menu-bottom">{SOON_BOTTOM.map(disabledItem)}</div>
        </nav>
        <div className="cms-content">{children}</div>
      </div>
    </div>
  );
}

export default CmsLayout;
