import { useState } from "react";
import CodeInput from "./CodeInput";
import { DEMO_RESET_CODE, kirimKodeReset, verifikasiKodeReset } from "../../../services/authService";
import Icon from "../Icon";

function CodeStep({ email, onVerified, onBack }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setInfo("");
    if (!/^\d{6}$/.test(code)) return setError("Enter all 6 digits.");
    setBusy(true);
    try {
      await verifikasiKodeReset(code);
      onVerified();
    } catch (problem) {
      setError(problem.message);
      setBusy(false);
    }
  }

  async function resend() {
    await kirimKodeReset(email);
    setError("");
    setInfo("A new code was sent.");
  }

  return (
    <form className="cms-auth-form" onSubmit={submit} noValidate>
      <h1>Check your email</h1>
      <p className="cms-muted">We sent a 6-digit code to {email}. It expires in 10 minutes.</p>
      <p className="cms-auth-demo" role="note">Demo mode: the code is {DEMO_RESET_CODE}. No email is sent.</p>
      <div>
        <p className="cms-label">Verification code</p>
        <CodeInput value={code} onChange={setCode} />
        {error && <p className="cms-error" role="alert">{error}</p>}
        {info && <p className="cms-muted" role="status">{info}</p>}
      </div>
      <button type="submit" className="cms-button is-primary" disabled={busy}>Verify code</button>
      <p className="cms-muted">
        Didn’t receive the code? <button type="button" className="cms-link" onClick={resend}>Resend code</button>
      </p>
      <button type="button" className="cms-link" onClick={onBack}><Icon name="arrow-left" /> Use a different email</button>
    </form>
  );
}

export default CodeStep;
