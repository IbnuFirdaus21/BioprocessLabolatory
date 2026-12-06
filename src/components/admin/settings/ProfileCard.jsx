import { useState } from "react";
import Field from "../Field";
import { sesiAktif, ubahProfil } from "../../../services/authService";
import { useCmsText } from "../../../hooks/useCmsText";
import { validateImage } from "../../../utils/validateUpload";
import { parseContact } from "../../../utils/contact";

const initials = (name) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?";

function ProfileCard() {
  const t = useCmsText();
  const session = sesiAktif();
  const [name, setName] = useState(session.name);
  const [email, setEmail] = useState(session.email);
  const [phone, setPhone] = useState(session.phone);
  const [photo, setPhoto] = useState(session.photoUrl ?? "");
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  async function pick(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const problem = await validateImage(file);
    setErrors((c) => ({ ...c, photo: problem }));
    if (!problem) setPhoto(URL.createObjectURL(file));
  }

  function save() {
    const found = {};
    if (!name.trim()) found.name = "Enter your name.";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) found.email = "Enter a valid email address.";
    if (phone && !parseContact(phone)) found.phone = "Use a phone number or “LINE: id”.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    ubahProfil({ name: name.trim(), email: email.trim(), phone: phone.trim(), photoUrl: photo });
    setDone(true);
  }

  function reset() {
    setName(session.name);
    setEmail(session.email);
    setPhone(session.phone);
    setPhoto(session.photoUrl ?? "");
    setErrors({});
    setDone(false);
  }

  return (
    <section className="cms-card" aria-labelledby="set-profile">
      <div>
        <h2 id="set-profile">{t("profile")}</h2>
        <p className="cms-muted">{t("profileIntro")}</p>
      </div>
      <div className="cms-row">
        {photo ? <img className="cms-avatar" src={photo} alt="" /> : <span className="cms-avatar" aria-hidden="true">{initials(name)}</span>}
        <label className="cms-button is-small">
          {t("changePhoto")}
          <input className="cms-sr" type="file" accept="image/jpeg,image/png" onChange={pick} />
        </label>
      </div>
      {errors.photo && <p className="cms-error" role="alert">{errors.photo}</p>}
      <div className="cms-grid">
        <Field id="set-name" label={t("fullName")} error={errors.name}>
          <input id="set-name" className="cms-input" value={name} onChange={(e) => { setName(e.target.value); setDone(false); }} />
        </Field>
        <Field id="set-email" label={t("email")} error={errors.email}>
          <input id="set-email" className="cms-input" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setDone(false); }} />
        </Field>
        <Field id="set-phone" label={t("phone")} error={errors.phone}>
          <input id="set-phone" className="cms-input" value={phone} onChange={(e) => { setPhone(e.target.value); setDone(false); }} />
        </Field>
        <div className="cms-field">
          <span className="cms-label">{t("role")}</span>
          <span><span className="cms-badge cms-badge-published">{session.role}</span></span>
        </div>
      </div>
      {done && <p className="cms-notice" role="status">{t("saved")}</p>}
      <div className="cms-actions">
        <button type="button" className="cms-button" onClick={reset}>{t("cancel")}</button>
        <button type="button" className="cms-button is-primary" onClick={save}>{t("saveChanges")}</button>
      </div>
    </section>
  );
}

export default ProfileCard;
