// Tambah atau ubah satu pengumuman
import { useState } from "react";
import Field from "../Field";
import PhotoPicker from "./PhotoPicker";
import { simpanPengumuman } from "../../../services/pageContentService";
import { validateImage } from "../../../utils/validateUpload";

function AnnouncementForm({ editing, onDone }) {
  const [title, setTitle] = useState(editing?.title ?? "");
  const [description, setDescription] = useState(editing?.description ?? "");
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});

  async function pick(picked) {
    const problem = picked[0] ? await validateImage(picked[0]) : "";
    setErrors((current) => ({ ...current, photo: problem }));
    setFiles(problem ? [] : picked);
  }

  async function save() {
    const found = {};
    if (!title.trim()) found.title = "Title is required.";
    if (!description.trim()) found.description = "Description is required.";
    if (errors.photo) found.photo = errors.photo;
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    await simpanPengumuman({
      ...(editing ? { id: editing.id } : {}),
      title: title.trim(),
      description: description.trim(),
      ...(files[0] ? { photoUrl: URL.createObjectURL(files[0]), photoName: files[0].name } : editing ? {} : { photoUrl: "", photoName: "" }),
    });
    setTitle("");
    setDescription("");
    setFiles([]);
    onDone();
  }

  return (
    <section className="cms-card" aria-label={editing ? "Edit announcement" : "Add announcement"}>
      <div>
        <h2>{editing ? "Edit announcement" : "Add announcement"}</h2>
        <p className="cms-muted">Public side: shown in the Announcements section with its title, description, and photo.</p>
      </div>
      <Field id="ann-title" label="Title" required error={errors.title}>
        <input id="ann-title" className="cms-input" placeholder="e.g. Practicum starts next Monday" aria-invalid={errors.title ? true : undefined} value={title} onChange={(e) => setTitle(e.target.value)} />
      </Field>
      <Field id="ann-description" label="Description" required error={errors.description}>
        <textarea id="ann-description" className="cms-input" rows="4" placeholder="Write the announcement details" aria-invalid={errors.description ? true : undefined} value={description} onChange={(e) => setDescription(e.target.value)} />
      </Field>
      <PhotoPicker label="Photo" optional files={files} onPick={pick} error={errors.photo} />
      <div className="cms-actions">
        <button type="button" className="cms-button" onClick={onDone}>Cancel</button>
        <button type="button" className="cms-button is-primary" onClick={save}>Save</button>
      </div>
    </section>
  );
}

export default AnnouncementForm;
