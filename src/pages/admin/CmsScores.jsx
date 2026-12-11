import { useState } from "react";
import CmsLayout from "../../components/admin/CmsLayout";
import PointsTab from "../../components/admin/points/PointsTab";
import ScoresTab from "../../components/admin/scores/ScoresTab";
import "../../components/admin/CmsPages.css";

const TABS = [
  ["scores", "Scores"],
  ["points", "Violation points"],
];

function CmsScores() {
  const [tab, setTab] = useState("scores");

  return (
    <CmsLayout>
      <div>
        <h1>Scores and Points</h1>
        <p className="cms-muted">
          {tab === "scores"
            ? "Enter and manage scores for each practicum stage. Scores range from 0 to 100."
            : "Record violation points for students. Totals are calculated automatically."}
        </p>
      </div>
      <div className="cms-tabs" role="group" aria-label="Section">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" className="cms-tab" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      {tab === "scores" ? <ScoresTab /> : <PointsTab />}
    </CmsLayout>
  );
}

export default CmsScores;
