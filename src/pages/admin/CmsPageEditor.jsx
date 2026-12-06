import { useCallback, useEffect, useState } from "react";
import CmsLayout from "../../components/admin/CmsLayout";
import HeroTab from "../../components/admin/pageEditor/HeroTab";
import AnnouncementTab from "../../components/admin/pageEditor/AnnouncementTab";
import PeopleTab from "../../components/admin/pageEditor/PeopleTab";
import { ambilHalaman } from "../../services/pageContentService";
import "../../components/admin/CmsPages.css";

const TABS = [
  ["hero", "Hero", HeroTab],
  ["announcement", "Announcement", AnnouncementTab],
  ["people", "The people behind", PeopleTab],
];

function CmsPageEditor() {
  const [tab, setTab] = useState("hero");
  const [page, setPage] = useState(null);

  // Salinan baru agar React menyadari ada perubahan
  const reload = useCallback(() => ambilHalaman().then((data) => setPage({ ...data })), []);
  useEffect(() => {
    reload();
  }, [reload]);

  const Current = TABS.find(([id]) => id === tab)[2];

  return (
    <CmsLayout>
      <div>
        <h1>Page Editor</h1>
        <p className="cms-muted">Edit the text and photos shown on the public homepage. Choose a section below.</p>
      </div>
      <div className="cms-tabs" role="group" aria-label="Section">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" className="cms-tab" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      {page && <Current key={tab} page={page} onChanged={reload} />}
    </CmsLayout>
  );
}

export default CmsPageEditor;
