import PracticalHeader from "../../components/practical/PracticalHeader";
import ScheduleTabs from "../../components/practical/ScheduleTabs";
import DocumentPanel from "../../components/practical/DocumentPanel";
import { usePracticalNeed } from "../../hooks/usePracticalNeed";

// Sementara, hapus setelah semua PDF tersedia
const LEGACY_FOLDER_URL = "https://drive.google.com/drive/folders/1UnDNmwSa5_DTrNJletuIkxcraOje5uPL?usp=drive_link";

function PracticalTeams() {
  const { items, failed, selected, setSelectedId } = usePracticalNeed("teams");

  return (
    <section className="practical">
      <div className="practical-wrap">
        <PracticalHeader
          title="Practical Schedules"
          description="The practical teams for your batch. The PDF opens directly on this page."
        />
        <ScheduleTabs />
        <DocumentPanel
          items={items}
          failed={failed}
          selected={selected}
          onSelect={setSelectedId}
          legacyFolderUrl={LEGACY_FOLDER_URL}
        />
      </div>
    </section>
  );
}

export default PracticalTeams;
