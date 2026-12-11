// Kerangka halaman login: panel hijau di kiri, formulir di kanan
import logo from "../../../assets/icons/icon.png";
import "../Cms.css";
import "../CmsForms.css";
import "./CmsAuth.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function AuthShell({ children }) {
  return (
    <div className="cms-auth">
      <meta name="robots" content="noindex" />
      <aside className="cms-auth-side">
        <img src={logo} alt="" />
        <h2>Bioprocess Laboratory</h2>
        <p className="cms-auth-sub">CMS Admin</p>
        <p className="cms-auth-text">
          Manage the practicum website: materials, practical needs, page content, scores, and activity logs.
        </p>
      </aside>
      <main className="cms-auth-main">
        {children}
      </main>
    </div>
  );
}

export default AuthShell;
