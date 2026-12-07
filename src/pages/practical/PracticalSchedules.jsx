import Reveal from "../../components/Reveal";
import PracticalHeader from "../../components/practical/PracticalHeader";
import ScheduleTabs from "../../components/practical/ScheduleTabs";
import DocumentPanel from "../../components/practical/DocumentPanel";
import { usePracticalNeed } from "../../hooks/usePracticalNeed";

// Sementara, hapus setelah semua PDF tersedia
const LEGACY_FOLDER_URL = "https://drive.google.com/drive/folders/1UnDNmwSa5_DTrNJletuIkxcraOje5uPL?usp=drive_link";

function PracticalSchedules() {
  const { items, failed, selected } = usePracticalNeed("schedules");

  return (
    <section className="practical">
      <div className="practical-wrap">
        <Reveal>
          <PracticalHeader
            title="Practical Schedules"
            description="The latest practical schedule. The PDF opens directly on this page."
          />
        </Reveal>
        <Reveal delay={100}>
          <ScheduleTabs />
        </Reveal>
        <Reveal className="practical-stack" delay={200}>
          <DocumentPanel
            items={items}
            failed={failed}
            selected={selected}
            legacyFolderUrl={LEGACY_FOLDER_URL}
          />
        </Reveal>
      </div>
    </section>
  );
}

export default PracticalSchedules;
