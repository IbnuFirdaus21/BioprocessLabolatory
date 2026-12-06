import { useCallback, useEffect, useState } from "react";
import TextSectionForm from "./TextSectionForm";
import PhotoPicker from "./PhotoPicker";
import GalleryEditDrawer from "./GalleryEditDrawer";
import Field from "../Field";
import { daftarGaleri, hapusFotoGaleri, tambahFotoGaleri, ubahBagian } from "../../../services/pageContentService";
import { validateImage } from "../../../utils/validateUpload";

const FIELDS = [
  { key: "eyebrow", label: "Eyebrow", required: true },
  { key: "title", label: "Title", required: true },
  { key: "description1", label: "Description – paragraph 1", textarea: true, required: true },
  { key: "description2", label: "Description – paragraph 2 (optional)", textarea: true },
  { key: "linkLabel", label: "Link label", required: true },
];

function PeopleTab({ page, onChanged }) {
  const [gallery, setGallery] = useState([]);
  const [editing, setEditing] = useState(null);
  const [caption, setCaption] = useState("");
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  const reload = useCallback(() => daftarGaleri().then(setGallery), []);
  useEffect(() => {
    reload();
  }, [reload]);

  async function pick(picked) {
    for (const file of picked) {
      const problem = await validateImage(file);
      if (problem) {
        setError(`${file.name}: ${problem}`);
        return setFiles([]);
      }
    }
    setError("");
    setFiles(picked);
  }

  async function add() {
    if (files.length === 0) return setError("Choose at least one photo.");
    await tambahFotoGaleri(files, caption);
    setFiles([]);
    setCaption("");
    reload();
  }

  async function remove(photo) {
    if (!window.confirm(`Delete "${photo.caption}"?`)) return;
    await hapusFotoGaleri(photo.id);
    reload();
  }

  return (
    <>
      <TextSectionForm
        title="Section text"
        intro="Public side: the text beside the photo gallery."
        fields={FIELDS}
        values={page.people}
        saveLabel="Save section text"
        onSave={(values) => ubahBagian("people", values, "Updated the people section text").then(onChanged)}
      />

      <section className="cms-card" aria-label="Add gallery photo">
        <div>
          <h2>Add gallery photo</h2>
          <p className="cms-muted">Public side: shown in the photo gallery on the practicum page.</p>
        </div>
        <Field id="gallery-new-caption" label="Caption (optional)">
          <input id="gallery-new-caption" className="cms-input" placeholder="e.g. Fermentation tank, Batch 1" value={caption} onChange={(e) => setCaption(e.target.value)} />
        </Field>
        <PhotoPicker label="Photos" multiple files={files} onPick={pick} error={error} />
        <div className="cms-actions">
          <button type="button" className="cms-button" onClick={() => { setFiles([]); setCaption(""); setError(""); }}>Cancel</button>
          <button type="button" className="cms-button is-primary" onClick={add}>Add to gallery</button>
        </div>
      </section>

      <section className="cms-card" aria-labelledby="gallery-title">
        <h2 id="gallery-title">Gallery photos ({gallery.length})</h2>
        <ul className="cms-gallery">
          {gallery.map((photo) => (
            <li key={photo.id}>
              <img src={photo.photoUrl} alt="" />
              <strong>{photo.caption}</strong>
              <div className="cms-row">
                <button type="button" className="cms-button is-small" onClick={() => setEditing(photo)}>Edit</button>
                <button type="button" className="cms-button is-small" onClick={() => remove(photo)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {editing && <GalleryEditDrawer key={editing.id} photo={editing} onSaved={reload} onClose={() => setEditing(null)} />}
    </>
  );
}

export default PeopleTab;
