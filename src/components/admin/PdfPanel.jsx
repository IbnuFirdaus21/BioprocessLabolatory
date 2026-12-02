import { lazy, Suspense } from "react";
import "../practical/Practical.css";

const PdfViewer = lazy(() => import("../practical/PdfViewer"));

function PdfPanel({ item }) {
  if (!item.fileUrl) {
    return <p className="cms-box">No file uploaded yet. Students see the old Drive folder button.</p>;
  }

  return (
    <Suspense fallback={<p className="cms-box">Loading viewer…</p>}>
      <PdfViewer key={item.fileUrl} fileUrl={item.fileUrl} fileName={item.fileName} />
    </Suspense>
  );
}

export default PdfPanel;
