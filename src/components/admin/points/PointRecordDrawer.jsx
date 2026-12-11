// Panel "Record violation": satu catatan yang sama ditambahkan ke semua praktikan yang dicentang
import { useState } from "react";
import Drawer from "../Drawer";
import PointFields from "./PointFields";
import { catatPoin, periksaFormPoin } from "../../../services/pointAdminService";

const today = () => new Date().toISOString().slice(0, 10);

function PointRecordDrawer({ students, materials, onRecorded, onClose }) {
  const [form, setForm] = useState({ category: "", materialId: "", date: today(), points: "", note: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  async function record() {
    const found = periksaFormPoin(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setBusy(true);
    await catatPoin({ students, form: { ...form, points: Number(form.points) } });
    await onRecorded(form.points);
  }

  return (
    <Drawer
      title="Record violation points"
      subtitle={students.length === 1 ? students[0].name : `${students.length} students selected`}
      onClose={onClose}
      footer={
        <>
          <span className="cms-spacer" />
          <button type="button" className="cms-button" onClick={onClose}>Cancel</button>
          <button type="button" className="cms-button is-primary" disabled={busy} onClick={record}>
            Record for {students.length} selected
          </button>
        </>
      }
    >
      {students.length > 1 && (
        <p className="cms-box">{students.map((s) => s.name).join(", ")}</p>
      )}
      <PointFields form={form} onChange={setForm} errors={errors} materials={materials} idPrefix="new-point" />
    </Drawer>
  );
}

export default PointRecordDrawer;
