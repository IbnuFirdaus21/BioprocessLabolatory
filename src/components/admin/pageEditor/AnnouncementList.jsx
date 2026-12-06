import { hapusPengumuman, ubahStatusPengumuman } from "../../../services/pageContentService";

function AnnouncementList({ items, onEdit, onChanged }) {
  async function remove(item) {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    await hapusPengumuman(item.id);
    onChanged();
  }

  return (
    <section className="cms-card" aria-labelledby="saved-announcements">
      <h2 id="saved-announcements">Saved announcements</h2>
      {items.length === 0 && <p className="cms-empty">No announcements yet.</p>}
      <ul className="cms-list">
        {items.map((item) => (
          <li key={item.id} className="cms-list-row">
            {item.photoUrl && <img className="cms-thumb" src={item.photoUrl} alt="" />}
            <div className="cms-list-main">
              <strong>
                {item.title}
                {item.status === "draft" && <span className="cms-badge cms-badge-draft">Draft</span>}
              </strong>
              <span className="cms-muted">{item.photoName ? `Photo · ${item.photoName}` : "No photo"}</span>
            </div>
            <button
              type="button"
              className={`cms-button is-small${item.status === "draft" ? " is-primary" : ""}`}
              onClick={() => ubahStatusPengumuman(item.id, item.status === "draft" ? "published" : "draft").then(onChanged)}
            >
              {item.status === "draft" ? "Publish" : "Unpublish"}
            </button>
            <button type="button" className="cms-button is-small" onClick={() => onEdit(item)}>Edit</button>
            <button type="button" className="cms-button is-small" onClick={() => remove(item)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AnnouncementList;
