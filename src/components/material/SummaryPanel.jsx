// Praktikan hanya MEMBACA ringkasan. Pembuatan dan penerbitan dilakukan admin di CMS.
import { ambilRingkasan } from "../../services/materialService";
import { useAsyncData } from "../../hooks/useAsyncData";

function SummaryPanel({ materialId }) {
  const { data, failed } = useAsyncData(ambilRingkasan, materialId);

  return (
    <div className="study-panel">
      <div>
        <h2>1. Summary</h2>
        <p className="study-muted">A quick AI overview of this video.</p>
      </div>
      {failed && <p>Could not load the summary.</p>}
      {data === null && <p>The summary has not been published yet.</p>}
      {data && (
        <>
          <p>{data}</p>
          <p className="study-note">AI-generated, may contain mistakes. Watch the video for the details.</p>
        </>
      )}
    </div>
  );
}

export default SummaryPanel;
