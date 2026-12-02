// Pratinjau, status terbit, riwayat, hapus, dan ganti file/link
import { useRef, useState } from "react";
import Drawer from "./Drawer";
import PdfPanel from "./PdfPanel";
import VideoPanel from "./VideoPanel";
import { batchLabel, findCategory } from "../../data/practicalCategories";
import { hapusPracticalNeed, ubahPracticalNeed } from "../../services/practicalNeedService";
import { itemName } from "../../utils/describeItem";
import { validatePdf, validateYouTube } from "../../utils/validateUpload";

const timeFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" });

function EditDrawer({ item, items, onChanged, onClose }) {
  const [tab, setTab] = useState("preview");
  const [link, setLink] = useState(item.videoUrl);
  const [error, setError] = useState("");
  const fileInput = useRef(null);
  const category = findCategory(item.category);
  // Item lain yang sedang terbit di kategori dan batch yang sama
  const live =
    item.status === "draft" &&
    items.find((i) => i.status === "published" && i.category === item.category && i.batch === item.batch);

  async function change(changes, action) {
    await ubahPracticalNeed(item.id, changes, action);
    await onChanged();
  }

  async function replaceFile(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const problem = await validatePdf(file);
    setError(problem);
    if (!problem) {
      change({ fileName: file.name, fileUrl: URL.createObjectURL(file), size: file.size }, "File replaced");
    }
  }

  function saveLink() {
    const problem = validateYouTube(link);
    setError(problem);
    if (!problem) change({ videoUrl: link.trim() }, "Link changed");
  }

  async function remove() {
    const warning = item.status === "published" ? " Students will no longer see it." : "";
    if (!window.confirm(`Delete "${itemName(item)}"?${warning}`)) return;
    await hapusPracticalNeed(item.id);
    await onChanged();
    onClose();
  }

  const footer = (
    <>
      <button type="button" className="cms-button is-danger" onClick={remove}>Delete</button>
      <span className="cms-spacer" />
      {category.isVideo ? (
        <>
          <button type="button" className="cms-button" onClick={saveLink}>Change link</button>
          <a className="cms-button is-primary" href={item.videoUrl} target="_blank" rel="noopener noreferrer">
            Open on YouTube
          </a>
        </>
      ) : (
        <>
          <button type="button" className="cms-button" onClick={() => fileInput.current.click()}>Replace file</button>
          <input ref={fileInput} type="file" accept="application/pdf,.pdf" hidden onChange={replaceFile} />
          {item.fileUrl && (
            <a className="cms-button is-primary" href={item.fileUrl} target="_blank" rel="noopener noreferrer">
              Open PDF viewer
            </a>
          )}
        </>
      )}
    </>
  );

  return (
    <Drawer
      title={itemName(item)}
      subtitle={`${category.label} · ${batchLabel(item.batch)}`}
      onClose={onClose}
      footer={footer}
    >
      <div className="cms-tabs" role="group" aria-label="Panel">
        <button type="button" className="cms-tab" aria-pressed={tab === "preview"} onClick={() => setTab("preview")}>
          Preview &amp; Status
        </button>
        <button type="button" className="cms-tab" aria-pressed={tab === "history"} onClick={() => setTab("history")}>
          History {item.history.length}
        </button>
      </div>

      {tab === "history" ? (
        <ul className="cms-history">
          {item.history.length === 0 && <li className="cms-muted">No changes yet.</li>}
          {item.history.map((entry, i) => (
            <li key={i}>
              <strong>{entry.action}</strong>
              <span className="cms-muted">{timeFormat.format(new Date(entry.at))}</span>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <label className="cms-label" htmlFor="cms-status">Publish status</label>
          <div className="cms-status-row">
            <select
              id="cms-status"
              className="cms-input"
              value={item.status}
              onChange={(e) =>
                change({ status: e.target.value }, e.target.value === "published" ? "Published" : "Moved to draft")
              }
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
            <span className="cms-muted">
              Student page: <strong>{item.status === "published" ? "Live" : "Hidden"}</strong>
            </span>
          </div>

          {live && <p className="cms-muted">Publishing this moves “{itemName(live)}” to Draft.</p>}

          {category.isVideo ? (
            <VideoPanel link={link} onLinkChange={setLink} savedUrl={item.videoUrl} error={error} />
          ) : (
            <>
              {error && <p className="cms-error" role="alert">{error}</p>}
              <PdfPanel item={item} />
            </>
          )}
        </>
      )}
    </Drawer>
  );
}

export default EditDrawer;
