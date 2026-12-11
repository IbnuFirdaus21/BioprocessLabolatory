import { useState } from "react";
import CmsLayout from "../../components/admin/CmsLayout";
import MaterialDrawer from "../../components/admin/material/MaterialDrawer";
import { useCmsMaterials } from "../../hooks/useCmsMaterials";
import { ubahMateri } from "../../services/materialAdminService";
import { formatContact } from "../../utils/contact";
import { validatePdf } from "../../utils/validateUpload";
import "../../components/admin/CmsPages.css";
import Icon from "../../components/admin/Icon";

function CmsMaterial() {
  const { materials, reload } = useCmsMaterials();
  const [editingId, setEditingId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState({ text: "", error: false });
  const editing = materials?.find((m) => m.id === editingId);

  // Tombol "+ Add PDF" di baris: ganti PDF tanpa membuka panel
  async function addPdf(material, file) {
    const problem = await validatePdf(file);
    if (problem) return setMessage({ text: `${material.name}: ${problem}`, error: true });
    await ubahMateri(material.id, { fileUrl: URL.createObjectURL(file), pdfName: file.name, pdfSize: file.size });
    await reload();
    setMessage({ text: `PDF for ${material.name} was updated.`, error: false });
  }

  return (
    <CmsLayout>
      <div className="cms-heading">
        <div>
          <h1>Material</h1>
          <p className="cms-muted">Select a material to view or edit its details.</p>
        </div>
        <button type="button" className="cms-button is-primary" onClick={() => setAdding(true)}>+ Add material</button>
      </div>

      {message.text && (
        <p className={`cms-notice${message.error ? " is-error" : ""}`} role={message.error ? "alert" : "status"}>{message.text}</p>
      )}

      <section className="cms-card" aria-labelledby="all-materials">
        <h2 id="all-materials">All materials</h2>
        {!materials && <p className="cms-empty">Loading…</p>}
        {materials?.length === 0 && <p className="cms-empty">No materials yet.</p>}
        <ul className="cms-list">
          {materials?.map((material) => (
            <li key={material.id} className="cms-list-row">
              <button type="button" className="cms-list-main" onClick={() => setEditingId(material.id)}>
                <strong>
                  {material.name}
                  {material.status === "draft" && <span className="cms-badge cms-badge-draft">Draft</span>}
                </strong>
                <span className="cms-muted">
                  Assistant: {material.assistant.name || "not set"}
                  {material.assistant.contactValue && ` · ${formatContact(material.assistant)}`}
                  {` · ${material.fileUrl ? "PDF" : "no PDF"} + ${material.videoUrl ? "video" : "no video"}`}
                </span>
              </button>
              <label className="cms-button is-small">
                + Add PDF
                <input
                  className="cms-sr"
                  type="file"
                  accept="application/pdf,.pdf"
                  aria-label={`Add PDF for ${material.name}`}
                  onChange={(e) => {
                    const file = e.target.files[0];
                    e.target.value = "";
                    if (file) addPdf(material, file);
                  }}
                />
              </label>
              <span className="cms-chevron" aria-hidden="true"><Icon name="chevron-right" /></span>
            </li>
          ))}
        </ul>
      </section>

      {editing && <MaterialDrawer key={editing.id} material={editing} onSaved={reload} onClose={() => setEditingId(null)} />}
      {adding && <MaterialDrawer onSaved={reload} onClose={() => setAdding(false)} />}
    </CmsLayout>
  );
}

export default CmsMaterial;
