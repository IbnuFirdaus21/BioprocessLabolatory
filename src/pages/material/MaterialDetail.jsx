import { Link, useParams } from "react-router-dom";
import Reveal from "../../components/Reveal";
import MaterialVideo from "../../components/material/MaterialVideo";
import SummaryPanel from "../../components/material/SummaryPanel";
import QuizPanel from "../../components/material/QuizPanel";
import AssistantSidebar from "../../components/material/AssistantSidebar";
import { detailMateri } from "../../services/materialService";
import { useAsyncData } from "../../hooks/useAsyncData";
import "../../components/material/Material.css";

function MaterialDetailContent({ materialId }) {
  const { data: item, failed } = useAsyncData(detailMateri, materialId);

  return (
    <section className="study">
      <div className="study-wrap">
        <Link className="study-back" to="/material">&lt; All materials</Link>

        {failed && <p>Could not load the material.</p>}
        {item === null && <p>Material not found.</p>}

        {item && (
          <>
            <Reveal>
              <p className="study-eyebrow">Material</p>
              <h1>{item.name}</h1>
            </Reveal>

            <div className="study-layout">
              <Reveal className="study-main" delay={100}>
                <MaterialVideo url={item.videoUrl} title={`Video ${item.name}`} />
                <div className="study-panel">
                  <h2>Description</h2>
                  <p>{item.description || "Description coming soon."}</p>
                </div>
                <SummaryPanel materialId={item.id} />
                <QuizPanel materialId={item.id} />
              </Reveal>

              <Reveal className="study-sidebar-wrap" delay={200}>
                <AssistantSidebar assistant={item.assistant} fileUrl={item.fileUrl} />
              </Reveal>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function MaterialDetail() {
  const { materialId } = useParams();
  return <MaterialDetailContent key={materialId} materialId={materialId} />;
}

export default MaterialDetail;
