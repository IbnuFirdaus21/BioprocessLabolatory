// Panel tambah / ubah material. Tanpa `material` = tambah baru.
import { useState } from "react";
import Drawer from "../Drawer";
import Field from "../Field";
import PdfPanel from "../PdfPanel";
import { buatMateri, hapusMateri, ubahMateri } from "../../../services/materialAdminService";
import { formatContact, parseContact } from "../../../utils/contact";
import { formatSize, validatePdf, validateYouTube } from "../../../utils/validateUpload";
import Icon from "../Icon";

function MaterialDrawer({ material, onSaved, onClose }) {
  const editing = Boolean(material);
  const [tab, setTab] = useState("details");
  const [status, setStatus] = useState(material?.status ?? "draft");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(material?.fileUrl ?? "");
  const [name, setName] = useState(material?.name ?? "");
  const [video, setVideo] = useState(material?.videoUrl ?? "");
  const [assistantName, setAssistantName] = useState(material?.assistant.name ?? "");
  const [contact, setContact] = useState(formatContact(material?.assistant));
  const [description, setDescription] = useState(material?.description ?? "");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const pdfName = file?.name ?? material?.pdfName ?? "";
  const pdfSize = file?.size ?? material?.pdfSize ?? 0;
  const videoLinked = video.trim() !== "" && validateYouTube(video) === "";
  const error = (key) => errors[key];

  function pickFile(e) {
    const picked = e.target.files[0];
    e.target.value = "";
    if (!picked) return;
    setFile(picked);
    setPreviewUrl(URL.createObjectURL(picked));
    setErrors((current) => ({ ...current, pdf: "" }));
  }

  async function save() {
    setSaving(true);
    const found = {};
    if (!name.trim()) found.name = "Enter the material name.";
    if (file) found.pdf = await validatePdf(file);
    else if (!material?.fileUrl) found.pdf = "Add a PDF file.";
    found.video = validateYouTube(video);
    if (!assistantName.trim()) found.assistantName = "Enter the assistant name.";
    const parsed = parseContact(contact);
    if (!parsed) found.contact = "Use a phone number (0812…) or “LINE: id”.";
    Object.keys(found).forEach((key) => !found[key] && delete found[key]);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setTab("details");
      setSaving(false);
      return;
    }

    const data = {
      name: name.trim(),
      description: description.trim(),
      videoUrl: video.trim(),
      status,
      assistant: { name: assistantName.trim(), ...parsed },
      ...(file ? { fileUrl: previewUrl, pdfName: file.name, pdfSize: file.size } : {}),
    };

    try {
      if (editing) await ubahMateri(material.id, data);
      else await buatMateri({ ...data, fileUrl: previewUrl, pdfName: file.name, pdfSize: file.size });
    } catch (problem) {
      setErrors({ name: problem.message });
      setSaving(false);
      return;
    }
    await onSaved();
    onClose();
  }

  async function remove() {
    if (!window.confirm(`Delete "${material.name}"? This cannot be undone.`)) return;
    await hapusMateri(material.id);
    await onSaved();
    onClose();
  }

  return (
    <Drawer
      title={editing ? `Edit ${material.name}` : "Add material"}
      subtitle={
        editing
          ? `Module ${material.number} · Assistant: ${material.assistant.name || "not set"}`
          : "Fill in the required fields (*) to add a new material."
      }
      onClose={onClose}
      footer={
        <>
          {editing && <button type="button" className="cms-button is-danger" onClick={remove}>Delete</button>}
          <span className="cms-spacer" />
          <button type="button" className="cms-button" onClick={onClose}>Cancel</button>
          <button type="button" className="cms-button is-primary" disabled={saving} onClick={save}>
            {editing ? "Save changes" : "Save material"}
          </button>
        </>
      }
    >
      {editing && (
        <div className="cms-tabs" role="group" aria-label="Section">
          <button type="button" className="cms-tab" aria-pressed={tab === "details"} onClick={() => setTab("details")}>Details</button>
          <button type="button" className="cms-tab" aria-pressed={tab === "preview"} onClick={() => setTab("preview")}>PDF preview</button>
        </div>
      )}

      {tab === "preview" && (
        previewUrl.startsWith("blob:") ? (
          <PdfPanel item={{ fileUrl: previewUrl, fileName: pdfName }} />
        ) : (
          <p className="cms-box">The preview works for PDFs uploaded here. This material still uses an old Drive link: use Replace to upload the PDF.</p>
        )
      )}

      {tab === "details" && (
        <>
          <div className="cms-status-row">
            <div style={{ flex: 1 }}>
              <Field id="mat-status" label="Publish status">
                <select id="mat-status" className="cms-input" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </Field>
            </div>
            {editing && (
              <p className="cms-muted">
                Video: <span className={`cms-badge ${videoLinked ? "cms-badge-published" : "cms-badge-draft"}`}>{videoLinked ? <><Icon name="check-circle-fill" /> Linked</> : "Not linked"}</span>
              </p>
            )}
          </div>

          <Field id="mat-pdf" label="PDF file" required error={error("pdf")}>
            {pdfName ? (
              <div className="cms-box cms-row">
                <span className="cms-icon">PDF</span>
                <span style={{ flex: 1 }}>
                  <strong>{pdfName}</strong>
                  <span className="cms-muted">{formatSize(pdfSize) || "Uploaded earlier"}</span>
                </span>
                <label className="cms-button is-small">
                  Replace
                  <input id="mat-pdf" className="cms-sr" type="file" accept="application/pdf,.pdf" onChange={pickFile} />
                </label>
              </div>
            ) : (
              <label className="cms-photo-picker">
                Choose a PDF file (PDF only)
                <span className="cms-button" style={{ display: "flex", margin: "10px auto 0", width: "fit-content" }}>+ Add PDF</span>
                <input id="mat-pdf" type="file" accept="application/pdf,.pdf" onChange={pickFile} />
              </label>
            )}
          </Field>

          <Field id="mat-name" label="Material" required error={error("name")}>
            <input id="mat-name" className="cms-input" placeholder="Material name" aria-invalid={error("name") ? true : undefined} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field id="mat-video" label="Video (URL)" required error={error("video")}>
            <input id="mat-video" className="cms-input" placeholder="https://youtube.com/…" aria-invalid={error("video") ? true : undefined} value={video} onChange={(e) => setVideo(e.target.value)} />
          </Field>
          <div className="cms-grid">
            <Field id="mat-assistant" label="Assistant name" required error={error("assistantName")}>
              <input id="mat-assistant" className="cms-input" placeholder="e.g. Rina Putri" aria-invalid={error("assistantName") ? true : undefined} value={assistantName} onChange={(e) => setAssistantName(e.target.value)} />
            </Field>
            <Field id="mat-contact" label="Phone / LINE" required error={error("contact")}>
              <input id="mat-contact" className="cms-input" placeholder="e.g. 0812-xxxx-xxxx or LINE: id" aria-invalid={error("contact") ? true : undefined} value={contact} onChange={(e) => setContact(e.target.value)} />
            </Field>
          </div>
          <Field id="mat-description" label="Description (optional)">
            <textarea id="mat-description" className="cms-input" rows="4" placeholder="Short description of the material" value={description} onChange={(e) => setDescription(e.target.value)} />
          </Field>
        </>
      )}
    </Drawer>
  );
}

export default MaterialDrawer;
