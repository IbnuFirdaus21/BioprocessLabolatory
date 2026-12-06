// Kartu satu langkah (ringkasan atau soal): judul, tombol buat, isi draft, tombol terbit
function AiStep({ number, title, intro, status, busy, hasContent, generateLabel, publishLabel, onGenerate, onPublish, children }) {
  return (
    <section className="cms-card" aria-labelledby={`ai-step-${number}`}>
      <div className="cms-card-head">
        <div className="cms-row">
          <span className="cms-step-number" aria-hidden="true">{number}</span>
          <div>
            <h2 id={`ai-step-${number}`}>{title}</h2>
            <p className="cms-muted">{intro}</p>
          </div>
        </div>
        {!hasContent && (
          <button type="button" className="cms-button is-primary" disabled={busy} onClick={onGenerate}>
            {busy ? "Generating…" : generateLabel}
          </button>
        )}
      </div>

      {hasContent && (
        <div className="cms-draft">
          <span className={`cms-badge ${status === "published" ? "cms-badge-published" : "cms-badge-draft"}`}>
            {status === "published" ? "Published" : "Draft · not published yet"}
          </span>
          {children}
          <p className="cms-muted">AI-generated draft, may contain mistakes. Review it before publishing.</p>
          <div className="cms-actions">
            <button type="button" className="cms-button" disabled={busy} onClick={onGenerate}>
              {busy ? "Generating…" : "Generate again"}
            </button>
            <button type="button" className="cms-button is-primary" disabled={busy || status === "published"} onClick={onPublish}>
              {status === "published" ? "Published" : publishLabel}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default AiStep;
