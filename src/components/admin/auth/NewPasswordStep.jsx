import { useState } from "react";
import Field from "../Field";
import PasswordInput from "../PasswordInput";
import { aturKataSandiBaru } from "../../../services/authService";
import { validatePassword } from "../../../utils/validateUpload";

function NewPasswordStep({ onDone }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const found = {};
    const problem = validatePassword(password);
    if (problem) found.password = problem;
    if (confirm !== password) found.confirm = "The passwords do not match.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setBusy(true);
    await aturKataSandiBaru();
    onDone();
  }

  return (
    <form className="cms-auth-form" onSubmit={submit} noValidate>
      <h1>Create new password</h1>
      <p className="cms-muted">Your new password must be different from the one you used before.</p>
      <Field id="new-password" label="New password" error={errors.password}>
        <PasswordInput id="new-password" value={password} onChange={setPassword} placeholder="At least 8 characters" autoComplete="new-password" invalid={Boolean(errors.password)} />
      </Field>
      <Field id="confirm-password" label="Confirm new password" error={errors.confirm}>
        <PasswordInput id="confirm-password" value={confirm} onChange={setConfirm} placeholder="Repeat the new password" autoComplete="new-password" invalid={Boolean(errors.confirm)} />
      </Field>
      <p className="cms-muted">Use at least 8 characters, with letters and numbers.</p>
      <button type="submit" className="cms-button is-primary" disabled={busy}>Reset password</button>
    </form>
  );
}

export default NewPasswordStep;
