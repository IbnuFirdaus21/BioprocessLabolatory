// Kolom isian satu catatan poin: kategori, materi (jika kategori Material), poin, tanggal, catatan
import Field from "../Field";
import { POINT_CATEGORIES, findPointCategory } from "../../../data/pointCategories";

// suggest: isi poin otomatis dengan nilai saran kategori (hanya saat mencatat baru, bukan saat mengedit)
function PointFields({ form, onChange, errors, materials, idPrefix, suggest = true }) {
  const id = (name) => `${idPrefix}-${name}`;
  const needsMaterial = findPointCategory(form.category)?.needsMaterial;

  function changeCategory(category) {
    const suggested = suggest ? findPointCategory(category)?.points ?? form.points : form.points;
    onChange({ ...form, category, points: String(suggested), materialId: findPointCategory(category)?.needsMaterial ? form.materialId : "" });
  }

  return (
    <>
      <div className="cms-grid">
        <Field id={id("category")} label="Category" required error={errors.category}>
          <select id={id("category")} className="cms-input" value={form.category} onChange={(e) => changeCategory(e.target.value)}>
            <option value="">Select category</option>
            {POINT_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.id}</option>)}
          </select>
        </Field>
        {needsMaterial && (
          <Field id={id("material")} label="Material" required error={errors.materialId}>
            <select id={id("material")} className="cms-input" value={form.materialId} onChange={(e) => onChange({ ...form, materialId: e.target.value })}>
              <option value="">Select material</option>
              {materials?.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </Field>
        )}
        <Field id={id("points")} label="Points" required error={errors.points}>
          <input id={id("points")} className="cms-input" inputMode="numeric" value={form.points} aria-invalid={errors.points ? true : undefined} onChange={(e) => onChange({ ...form, points: e.target.value })} />
        </Field>
        <Field id={id("date")} label="Date" required error={errors.date}>
          <input id={id("date")} className="cms-input" type="date" value={form.date} max={new Date().toISOString().slice(0, 10)} onChange={(e) => onChange({ ...form, date: e.target.value })} />
        </Field>
      </div>
      <Field id={id("note")} label="Note (optional)" error={errors.note}>
        <input id={id("note")} className="cms-input" placeholder="e.g. Late to registration" value={form.note} onChange={(e) => onChange({ ...form, note: e.target.value })} />
      </Field>
    </>
  );
}

export default PointFields;
