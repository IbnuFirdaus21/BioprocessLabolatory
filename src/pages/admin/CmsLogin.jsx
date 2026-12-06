import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import AuthShell from "../../components/admin/auth/AuthShell";
import Field from "../../components/admin/Field";
import PasswordInput from "../../components/admin/PasswordInput";
import Toggle from "../../components/admin/Toggle";
import { masuk, sesiAktif } from "../../services/authService";
import "../../components/admin/CmsForms.css";

function CmsLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (sesiAktif()) return <Navigate to="/admin/practical-needs" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await masuk({ identifier, password, remember });
      navigate(location.state?.from || "/admin/practical-needs", { replace: true });
    } catch (problem) {
      setError(problem.message);
      setBusy(false);
    }
  }

  return (
    <AuthShell>
      <form className="cms-auth-form" onSubmit={handleSubmit} noValidate>
        <h1>Assistant login</h1>
        <p className="cms-muted">Sign in to manage the Bioprocess Laboratory website.</p>
        <p className="cms-auth-demo" role="note">Demo mode: use any email or username and a password of at least 8 characters.</p>
        <Field id="cms-login-id" label="Email or username" error={error ? undefined : ""}>
          <input
            id="cms-login-id"
            className="cms-input"
            type="text"
            value={identifier}
            placeholder="name or name@bioprocess.example"
            autoComplete="username"
            aria-invalid={error ? true : undefined}
            onChange={(event) => setIdentifier(event.target.value)}
          />
        </Field>
        <Field id="cms-login-password" label="Password" error={error}>
          <PasswordInput
            id="cms-login-password"
            value={password}
            onChange={setPassword}
            placeholder="At least 8 characters"
            autoComplete="current-password"
            invalid={Boolean(error)}
          />
        </Field>
        <div className="cms-auth-row">
          <label className="cms-auth-check">
            <Toggle checked={remember} onChange={setRemember} label="Remember me" labelHidden />
          </label>
          <Link className="cms-link" to="/admin/forgot-password">Forgot password?</Link>
        </div>
        <button type="submit" className="cms-button is-primary" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AuthShell>
  );
}

export default CmsLogin;
