// Pilih foto (JPG/PNG, maks 5 MB). Memeriksa isi file dan mengirim hasilnya ke atas.
import { useId } from "react";
import Icon from "../Icon";

function PhotoPicker({ label, multiple, files, onPick, error, optional }) {
  const id = useId();
  const names = files.map((f) => f.name).join(", ");

  return (
    <div className="cms-field">
      <label className="cms-label" htmlFor={id}>
        {label}
        {optional ? " (optional)" : " *"}
      </label>
      <label className="cms-photo-picker">
        {names || <><Icon name="upload" /> {`Choose ${multiple ? "one or more photos" : "an image"} (JPG / PNG, max 5 MB${multiple ? " each" : ""})`}</>}
        <input
          id={id}
          type="file"
          accept="image/jpeg,image/png"
          multiple={multiple}
          onChange={(e) => {
            onPick([...e.target.files]);
            e.target.value = "";
          }}
        />
      </label>
      {error && <p className="cms-error" role="alert">{error}</p>}
    </div>
  );
}

export default PhotoPicker;
