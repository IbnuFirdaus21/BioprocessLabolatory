import { useState } from "react";
import Drawer from "../Drawer";
import PointFields from "./PointFields";
import { hapusCatatanPoin, periksaFormPoin, ubahCatatanPoin } from "../../../services/pointAdminService";

function PointEditDrawer({ record, student, materials, onSaved, onClose }) {
  const [form, setForm] = useState({
    category: record.category,
    materialId: record.materialId ?? "",
    date: record.date,
    points: String(record.points),
    note: record.note ?? "",
  });
  const [errors, setErrors] = useState({});

  async function save() {
    const found = periksaFormPoin(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    await ubahCatatanPoin(record, { ...form, materialId: form.materialId || null, points: Number(form.points) }, student.name);
    await onSaved();
    onClose();
  }

  async function remove() {
    if (!window.confirm("Delete this violation record? This cannot be undone.")) return;
    await hapusCatatanPoin(record, student.name);
    await onSaved();
    onClose();
  }

  return (
    <Drawer
      title="Edit violation points"
      subtitle={student.name}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="cms-button is-danger" onClick={remove}>Delete</button>
          <span className="cms-spacer" />
          <button type="button" className="cms-button" onClick={onClose}>Cancel</button>
          <button type="button" className="cms-button is-primary" onClick={save}>Save changes</button>
        </>
      }
    >
      <PointFields form={form} onChange={setForm} errors={errors} materials={materials} idPrefix="edit-point" suggest={false} />
    </Drawer>
  );
}

export default PointEditDrawer;
