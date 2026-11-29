// Pemilih batch (opsional) + isi dokumen (PDF viewer, atau tombol folder lama kalau file belum ada).
import { lazy, Suspense } from "react";
import BatchSelector from "./BatchSelector";
import "./Practical.css";

// Library PDF cukup besar, jadi baru diunduh saat benar-benar dipakai
const PdfViewer = lazy(() => import("./PdfViewer"));

function DocumentPanel({ items, failed, selected, onSelect, legacyFolderUrl, showBatchSelector = false }) {
  if (failed) return <p className="practical-description">Could not load the documents.</p>;
  if (!items) return <p className="practical-description">Loading…</p>;
  if (!selected) return <p className="practical-description">No documents yet.</p>;

  return (
    <>
      {showBatchSelector && (
        <BatchSelector items={items} selectedId={selected.id} onSelect={onSelect} />
      )}

      {selected.fileUrl ? (
        <Suspense fallback={<p className="practical-description">Loading viewer…</p>}>
          <PdfViewer key={selected.id} fileUrl={selected.fileUrl} fileName={selected.fileName} />
        </Suspense>
      ) : (
        <div className="practical-viewer">
          <div className="practical-toolbar">
            <span className="practical-filename">{selected.fileName}</span>
          </div>
          <div className="practical-frame practical-empty">
            <p>This document is not available on this page yet.</p>
            <a href={legacyFolderUrl} target="_blank" rel="noopener noreferrer">
              Open the Drive folder ↗
            </a>
          </div>
        </div>
      )}
    </>
  );
}

export default DocumentPanel;
