import { useState } from "react";
import { Link } from "react-router-dom";
import Field from "../Field";
import { kirimKodeReset } from "../../../services/authService";
import Icon from "../Icon";

function EmailStep({ onSent }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await kirimKodeReset(email);
      onSent(email.trim());
    } catch (problem) {
      setError(problem.message);
      setBusy(false);
    }
  }

  return (
    <form className="cms-auth-form" onSubmit={submit} noValidate>
      <h1>Forgot password?</h1>
      <p className="cms-muted">Enter the email linked to your assistant account. We’ll send you a 6-digit verification code.</p>
      <Field id="reset-email" label="Email address" error={error}>
        <input
          id="reset-email"
          className="cms-input"
          type="email"
          placeholder="e.g. rina.putri@bioprocess-lab.example"
          autoComplete="email"
          aria-invalid={error ? true : undefined}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Field>
      <button type="submit" className="cms-button is-primary" disabled={busy}>Send verification code</button>
      <Link className="cms-link" to="/admin/login"><Icon name="arrow-left" /> Back to login</Link>
    </form>
  );
}

export default EmailStep;
