import { useState } from "react";
import Drawer from "../Drawer";
import Field from "../Field";
import PhotoPicker from "./PhotoPicker";
import { ubahFotoGaleri } from "../../../services/pageContentService";
import { validateImage } from "../../../utils/validateUpload";

function GalleryEditDrawer({ photo, onSaved, onClose }) {
  const [caption, setCaption] = useState(photo.caption);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  async function pick(picked) {
    const problem = picked[0] ? await validateImage(picked[0]) : "";
    setError(problem);
    setFiles(problem ? [] : picked);
  }

  async function save() {
    if (error) return;
    await ubahFotoGaleri(photo.id, {
      caption: caption.trim() || photo.caption,
      ...(files[0] ? { photoUrl: URL.createObjectURL(files[0]) } : {}),
    });
    await onSaved();
    onClose();
  }

  return (
    <Drawer
      title="Edit gallery photo"
      subtitle={photo.caption}
      onClose={onClose}
      footer={
        <>
          <span className="cms-spacer" />
          <button type="button" className="cms-button" onClick={onClose}>Cancel</button>
          <button type="button" className="cms-button is-primary" onClick={save}>Save changes</button>
        </>
      }
    >
      <img className="cms-photo" src={photo.photoUrl} alt="" />
      <Field id="gallery-caption" label="Caption">
        <input id="gallery-caption" className="cms-input" value={caption} onChange={(e) => setCaption(e.target.value)} />
      </Field>
      <PhotoPicker label="Replace photo" optional files={files} onPick={pick} error={error} />
    </Drawer>
  );
}

export default GalleryEditDrawer;
