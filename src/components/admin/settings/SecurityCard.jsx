import { useState } from "react";
import Field from "../Field";
import PasswordInput from "../PasswordInput";
import { useCmsText } from "../../../hooks/useCmsText";
import { validatePassword } from "../../../utils/validateUpload";

// DEMO: kata sandi tidak diperiksa/disimpan di mana pun. Backend yang akan memverifikasi kata sandi lama.
function SecurityCard() {
  const t = useCmsText();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  function update() {
    const found = {};
    if (!current) found.current = "Enter your current password.";
    const problem = validatePassword(next);
    if (problem) found.next = problem;
    else if (next === current) found.next = "The new password must be different.";
    if (confirm !== next) found.confirm = "The passwords do not match.";
    setErrors(found);
    setDone(false);
    if (Object.keys(found).length > 0) return;
    setCurrent("");
    setNext("");
    setConfirm("");
    setDone(true);
  }

  return (
    <section className="cms-card" aria-labelledby="set-security">
      <div>
        <h2 id="set-security">{t("security")}</h2>
        <p className="cms-muted">{t("securityIntro")}</p>
      </div>
      <Field id="sec-current" label={t("currentPassword")} error={errors.current}>
        <PasswordInput id="sec-current" value={current} onChange={setCurrent} autoComplete="current-password" invalid={Boolean(errors.current)} />
      </Field>
      <div className="cms-grid">
        <Field id="sec-new" label={t("newPassword")} error={errors.next}>
          <PasswordInput id="sec-new" value={next} onChange={setNext} placeholder="At least 8 characters" autoComplete="new-password" invalid={Boolean(errors.next)} />
        </Field>
        <Field id="sec-confirm" label={t("confirmPassword")} error={errors.confirm}>
          <PasswordInput id="sec-confirm" value={confirm} onChange={setConfirm} placeholder="Repeat the new password" autoComplete="new-password" invalid={Boolean(errors.confirm)} />
        </Field>
      </div>
      {done && <p className="cms-notice" role="status">{t("saved")} (demo: nothing was changed on a server)</p>}
      <div className="cms-actions">
        <button type="button" className="cms-button is-primary" onClick={update}>{t("updatePassword")}</button>
      </div>
    </section>
  );
}

export default SecurityCard;
