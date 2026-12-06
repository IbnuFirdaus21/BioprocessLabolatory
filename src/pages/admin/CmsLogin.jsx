import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import AuthShell from "../../components/admin/auth/AuthShell";
import Field from "../../components/admin/Field";
import PasswordInput from "../../components/admin/PasswordInput";
import { masuk, sesiAktif } from "../../services/authService";
import "../../components/admin/CmsForms.css";

function CmsLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const [failed, setFailed] = useState("");
  const [busy, setBusy] = useState(false);

  if (sesiAktif()) return <Navigate to="/admin/practical-needs" replace />;

  async function submit(e) {
    e.preventDefault();
    const found = {};
    if (!identifier.trim()) found.identifier = "Enter your email or username.";
    if (!password) found.password = "Enter your password.";
    setErrors(found);
    setFailed("");
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      await masuk({ identifier, password, remember });
      navigate(location.state?.from ?? "/admin/practical-needs", { replace: true });
    } catch (error) {
      setFailed(error.message);
      setBusy(false);
    }
  }

  return (
    <AuthShell>
      <form className="cms-auth-form" onSubmit={submit} noValidate>
        <h1>Assistant login</h1>
        <p className="cms-muted">Sign in with your assistant account to manage the lab website.</p>
        <p className="cms-auth-demo" role="note">
          Demo mode: any email or username works with a password of 8 or more characters. This is not real security.
        </p>

        <Field id="login-id" label="Email or username" error={errors.identifier}>
          <input
            id="login-id"
            className="cms-input"
            placeholder="e.g. rina.putri"
            autoComplete="username"
            aria-invalid={errors.identifier ? true : undefined}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
        </Field>
        <Field id="login-password" label="Password" error={errors.password}>
          <PasswordInput
            id="login-password"
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
            invalid={Boolean(errors.password)}
          />
        </Field>

        <div className="cms-auth-row">
          <label className="cms-auth-check">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            Remember me
          </label>
          <Link className="cms-link" to="/admin/forgot-password">Forgot password?</Link>
        </div>

        {failed && <p className="cms-notice is-error" role="alert">{failed}</p>}
        <button type="submit" className="cms-button is-primary" disabled={busy}>
          {busy ? "Signing in…" : "Log in"}
        </button>
        <p className="cms-muted">Only registered laboratory assistants can sign in.</p>
      </form>
    </AuthShell>
  );
}

export default CmsLogin;
