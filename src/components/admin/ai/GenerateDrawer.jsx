// Panel "Generate": pilih materi, jenis konten, dan (untuk kuis) jumlah soal
import { useState } from "react";
import Drawer from "../Drawer";
import Field from "../Field";
import { AI_TYPES, DEFAULT_QUIZ_COUNT, QUIZ_COUNTS } from "../../../data/aiQuizOptions";
import { buatKontenAi } from "../../../services/aiContentService";

function GenerateDrawer({ materials, items, onCreated, onClose }) {
  const [materialId, setMaterialId] = useState("");
  const [type, setType] = useState("summary");
  const [count, setCount] = useState(DEFAULT_QUIZ_COUNT);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const material = materials.find((m) => m.id === materialId);
  const existing = material && items.find((item) => item.id === `${type}-${material.id}`);

  async function generate() {
    if (!material) return setError("Select a material.");
    setBusy(true);
    const created = await buatKontenAi({ material, type, count });
    onCreated(created);
  }

  return (
    <Drawer
      title="Generate with AI"
      subtitle="The AI writes a draft from the material video. You review and edit it before publishing."
      onClose={onClose}
      footer={
        <>
          <span className="cms-spacer" />
          <button type="button" className="cms-button" onClick={onClose}>Cancel</button>
          <button type="button" className="cms-button is-primary" disabled={busy} onClick={generate}>
            {busy ? "Generating…" : "Generate"}
          </button>
        </>
      }
    >
      <Field id="gen-material" label="Material" required error={error}>
        <select id="gen-material" className="cms-input" value={materialId} onChange={(e) => { setMaterialId(e.target.value); setError(""); }}>
          <option value="">Select material</option>
          {materials.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
      </Field>

      <div>
        <p className="cms-label">What to generate</p>
        <div className="cms-tabs" role="group" aria-label="What to generate">
          {AI_TYPES.map(([id, label]) => (
            <button key={id} type="button" className="cms-tab" aria-pressed={type === id} onClick={() => setType(id)}>{label}</button>
          ))}
        </div>
      </div>

      {type === "quiz" && (
        <Field id="gen-count" label="Number of questions">
          <select id="gen-count" className="cms-input" value={count} onChange={(e) => setCount(Number(e.target.value))}>
            {QUIZ_COUNTS.map((n) => <option key={n} value={n}>{n} questions</option>)}
          </select>
        </Field>
      )}

      {existing && (
        <p className="cms-notice is-error" role="status">
          This material already has a {type === "quiz" ? "quiz" : "summary"} ({existing.status}). Generating will replace it with a new draft.
        </p>
      )}
    </Drawer>
  );
}

export default GenerateDrawer;
