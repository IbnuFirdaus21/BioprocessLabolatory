import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { practicalPages } from "../data/practicalPages";
import { daftarPracticalNeed } from "../services/practicalNeedService";
import "./PracticalDocument.css";

// Library PDF cukup besar, jadi baru diunduh saat benar-benar dipakai
const PdfViewer = lazy(() => import("../components/PdfViewer"));

const scheduleTabs = [
  { label: "Schedules", to: "/practical-schedules" },
  { label: "Teams", to: "/practical-schedules/teams" },
];

function PracticalDocument({ category }) {
  const page = practicalPages[category];
  const { pathname } = useLocation();
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let active = true;
    daftarPracticalNeed(category)
      .then((data) => active && setItems(data))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [category]);

  const selected = items?.find((item) => item.id === selectedId) ?? items?.[0];

  return (
    <section className="practical">
      <div className="practical-wrap">
        <header>
          <p className="practical-eyebrow">Practical Needs</p>
          <h1 className="practical-title">{page.title}</h1>
          <p className="practical-description">{page.description}</p>
        </header>

        {page.showScheduleTabs && (
          <nav className="practical-row" aria-label="Schedule sections">
            {scheduleTabs.map((tab) => (
              <Link
                key={tab.to}
                to={tab.to}
                className={`practical-pill${pathname === tab.to ? " is-active" : ""}`}
                aria-current={pathname === tab.to ? "page" : undefined}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
        )}

        {failed && <p className="practical-description">Could not load the documents.</p>}
        {!failed && !items && <p className="practical-description">Loading…</p>}
        {items?.length === 0 && <p className="practical-description">No documents yet.</p>}

        {selected && (
          <>
            <div className="practical-row" role="group" aria-label="Batch">
              <span className="practical-batch-label">Batch</span>
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`practical-pill${item.id === selected.id ? " is-active" : ""}`}
                  aria-pressed={item.id === selected.id}
                  onClick={() => setSelectedId(item.id)}
                >
                  {item.title}
                </button>
              ))}
            </div>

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
                  <a href={page.legacyFolderUrl} target="_blank" rel="noopener noreferrer">
                    Open the Drive folder ↗
                  </a>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default PracticalDocument;
