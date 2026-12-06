// Formulir teks satu bagian beranda. fields = [{ key, label, textarea?, required? }]
import { useState } from "react";
import Field from "../Field";

function TextSectionForm({ title, intro, fields, values, onSave, saveLabel }) {
  const [draft, setDraft] = useState(values);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  async function save() {
    const found = {};
    fields.forEach(({ key, label, required }) => {
      if (required && !String(draft[key] ?? "").trim()) found[key] = `${label} is required.`;
    });
    setErrors(found);
    if (Object.keys(found).length > 0) return setDone(false);
    await onSave(Object.fromEntries(fields.map(({ key }) => [key, String(draft[key] ?? "").trim()])));
    setDone(true);
  }

  return (
    <section className="cms-card" aria-label={title}>
      <div>
        <h2>{title}</h2>
        <p className="cms-muted">{intro}</p>
      </div>
      {fields.map(({ key, label, textarea, required }) => {
        const id = `${title}-${key}`.replace(/\s+/g, "-");
        const props = {
          id,
          className: "cms-input",
          value: draft[key] ?? "",
          "aria-invalid": errors[key] ? true : undefined,
          onChange: (e) => { setDone(false); setDraft({ ...draft, [key]: e.target.value }); },
        };
        return (
          <Field key={key} id={id} label={label} required={required} error={errors[key]}>
            {textarea ? <textarea rows="4" {...props} /> : <input {...props} />}
          </Field>
        );
      })}
      {done && <p className="cms-notice" role="status">Saved.</p>}
      <div className="cms-actions">
        <button type="button" className="cms-button" onClick={() => { setDraft(values); setErrors({}); setDone(false); }}>Cancel</button>
        <button type="button" className="cms-button is-primary" onClick={save}>{saveLabel}</button>
      </div>
    </section>
  );
}

export default TextSectionForm;
