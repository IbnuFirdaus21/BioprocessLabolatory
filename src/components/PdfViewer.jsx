import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Harus diatur di file yang sama dengan <Document>. Build "legacy" untuk browser yang agak lama.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

class PdfErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <p className="practical-message">The PDF could not be displayed. Try the Download button.</p>;
  }
}

const loading = <p className="practical-message">Loading document…</p>;

function PdfViewer({ fileUrl, fileName }) {
  const scrollRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(scrollRef.current);
    return () => observer.disconnect();
  }, []);

  // Halaman aktif = halaman terakhir yang bagian atasnya sudah melewati tengah area baca
  function handleScroll() {
    const box = scrollRef.current;
    const middle = box.scrollTop + box.clientHeight / 2;
    let page = 1;
    box.querySelectorAll("[data-page]").forEach((el) => {
      if (el.offsetTop <= middle) page = Number(el.dataset.page);
    });
    setCurrentPage(page);
  }

  return (
    <div className="practical-viewer">
      <div className="practical-toolbar">
        <span className="practical-filename">{fileName}</span>
        <div className="practical-controls">
          {numPages > 0 && (
            <span className="practical-filename">
              {currentPage} / {numPages}
            </span>
          )}
          <a className="practical-download" href={fileUrl} download={fileName}>
            Download
          </a>
        </div>
      </div>

      <div className="practical-frame" ref={scrollRef} onScroll={handleScroll} tabIndex={0}>
        <PdfErrorBoundary>
          <Suspense fallback={loading}>
            <Document file={fileUrl} onLoadSuccess={(pdf) => setNumPages(pdf.numPages)}>
              {Array.from({ length: numPages }, (_, i) => i + 1).map((number) => (
                <div
                  key={number}
                  data-page={number}
                  className="practical-page"
                  style={{ minHeight: width * 1.41 }}
                >
                  {/* Hanya halaman di sekitar posisi baca yang digambar, agar ponsel tidak kehabisan memori */}
                  {width > 0 && Math.abs(number - currentPage) <= 2 && (
                    <Suspense fallback={loading}>
                      <Page pageNumber={number} width={width} />
                    </Suspense>
                  )}
                </div>
              ))}
            </Document>
          </Suspense>
        </PdfErrorBoundary>
      </div>
    </div>
  );
}

export default PdfViewer;
