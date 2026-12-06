// Kartu satu foto: foto sekarang, pilih foto baru, tombol simpan (dan hapus jika ada)
import { useState } from "react";
import PhotoPicker from "./PhotoPicker";
import { validateImage } from "../../../utils/validateUpload";

function PhotoCard({ title, intro, currentUrl, currentLabel, pickLabel, saveLabel, removeLabel, onSave, onRemove }) {
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  async function pick(picked) {
    setDone("");
    const problem = picked[0] ? await validateImage(picked[0]) : "";
    setError(problem);
    setFiles(problem ? [] : picked);
  }

  async function save() {
    if (files.length === 0) return setError("Choose an image first.");
    await onSave(files[0]);
    setFiles([]);
    setDone("Saved.");
  }

  return (
    <section className="cms-card" aria-label={title}>
      <div>
        <h2>{title}</h2>
        <p className="cms-muted">{intro}</p>
      </div>
      <div>
        <p className="cms-label">{currentLabel}</p>
        {currentUrl ? <img className="cms-photo" src={currentUrl} alt="" /> : <p className="cms-box">No photo set.</p>}
      </div>
      <PhotoPicker label={pickLabel} files={files} onPick={pick} error={error} />
      {done && <p className="cms-notice" role="status">{done}</p>}
      <div className="cms-actions">
        {onRemove && currentUrl && (
          <button type="button" className="cms-button" onClick={async () => { await onRemove(); setDone("Removed."); }}>{removeLabel}</button>
        )}
        <button type="button" className="cms-button" onClick={() => { setFiles([]); setError(""); setDone(""); }}>Cancel</button>
        <button type="button" className="cms-button is-primary" onClick={save}>{saveLabel}</button>
      </div>
    </section>
  );
}

export default PhotoCard;
