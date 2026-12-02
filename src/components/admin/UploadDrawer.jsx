import { useState } from "react";
import Drawer from "./Drawer";
import { batches, batchLabel, buildTitle, findCategory, practicalCategories } from "../../data/practicalCategories";
import { safetyInduction } from "../../data/safetyInduction";
import { buatPracticalNeed } from "../../services/practicalNeedService";
import { itemName } from "../../utils/describeItem";
import { validatePdf, validateYouTube } from "../../utils/validateUpload";

function UploadDrawer({ items, onChanged, onClose }) {
  const [categoryId, setCategoryId] = useState("");
  const [batch, setBatch] = useState("");
  const [file, setFile] = useState(null);
  const [link, setLink] = useState("");
  const [status, setStatus] = useState("draft");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const category = findCategory(categoryId);
  const slotBatch = category?.hasBatch ? Number(batch) || null : null;
  const replaced =
    status === "published" &&
    items.find((i) => i.status === "published" && i.category === categoryId && i.batch === slotBatch);

  async function submit() {
    setSaving(true);
    const found = {};
    if (!category) found.category = "Select a category.";
    if (category?.hasBatch && !batch) found.batch = "Select a batch.";
    const fileProblem = category?.isVideo ? validateYouTube(link) : await validatePdf(file);
    if (fileProblem) found.file = fileProblem;
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setSaving(false);
      return;
    }

    await buatPracticalNeed({
      category: categoryId,
      batch: slotBatch,
      status,
      description: description.trim() || (category.isVideo ? safetyInduction.description : ""),
      title: category.isVideo ? safetyInduction.title : buildTitle(categoryId, slotBatch),
      ...(category.isVideo
        ? { videoUrl: link.trim() }
        : { fileName: file.name, fileUrl: URL.createObjectURL(file), size: file.size }),
    });
    await onChanged();
    onClose();
  }

  const error = (key) => errors[key] && <p className="cms-error" role="alert">{errors[key]}</p>;

  return (
    <Drawer
      title="Upload file"
      subtitle="Add a file to the student Practical Needs pages."
      onClose={onClose}
      footer={
        <>
          <span className="cms-spacer" />
          <button type="button" className="cms-button" onClick={onClose}>Cancel</button>
          <button type="button" className="cms-button is-primary" disabled={saving} onClick={submit}>
            Upload file
          </button>
        </>
      }
    >
      <div className="cms-grid">
        <div>
          <label className="cms-label" htmlFor="up-category">Category *</label>
          <select id="up-category" className="cms-input" value={categoryId} onChange={(e) => { setCategoryId(e.target.value); setErrors({}); }}>
            <option value="">Select category</option>
            {practicalCategories.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
          {error("category")}
        </div>
        <div>
          <label className="cms-label" htmlFor="up-batch">Batch *</label>
          {category && !category.hasBatch ? (
            <select id="up-batch" className="cms-input" disabled>
              <option>All batches</option>
            </select>
          ) : (
            <select id="up-batch" className="cms-input" value={batch} onChange={(e) => setBatch(e.target.value)}>
              <option value="">Select batch</option>
              {batches.map((b) => (
                <option key={b} value={b}>{batchLabel(b)}</option>
              ))}
            </select>
          )}
          {error("batch")}
        </div>
      </div>

      <div>
        <label className="cms-label" htmlFor="up-file">{category?.isVideo ? "YouTube link *" : "File *"}</label>
        {category?.isVideo ? (
          <input id="up-file" className="cms-input" placeholder="https://www.youtube.com/watch?v=…" value={link} onChange={(e) => setLink(e.target.value)} />
        ) : (
          <input id="up-file" className="cms-dropzone" type="file" accept="application/pdf,.pdf" onChange={(e) => setFile(e.target.files[0] ?? null)} />
        )}
        {error("file")}
      </div>

      <div>
        <label className="cms-label" htmlFor="up-status">Publish status</label>
        <select id="up-status" className="cms-input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
        {replaced && <p className="cms-muted">“{itemName(replaced)}” will be moved to Draft.</p>}
      </div>

      <div>
        <label className="cms-label" htmlFor="up-description">Description (optional)</label>
        <textarea id="up-description" className="cms-input" rows="3" placeholder="Short note about this file" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
    </Drawer>
  );
}

export default UploadDrawer;
