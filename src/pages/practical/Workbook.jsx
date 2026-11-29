import Reveal from "../../components/Reveal";
import PracticalHeader from "../../components/practical/PracticalHeader";
import DocumentPanel from "../../components/practical/DocumentPanel";
import { usePracticalNeed } from "../../hooks/usePracticalNeed";

// Sementara, hapus setelah semua PDF tersedia
const LEGACY_FOLDER_URL = "https://drive.google.com/drive/folders/16C9j7YNM0x4o7MjDEDBnGmjAsc5Zss2c?usp=drive_link";

function Workbook() {
  const { items, failed, selected, setSelectedId } = usePracticalNeed("workbook");

  return (
    <section className="practical">
      <div className="practical-wrap">
        <Reveal>
          <PracticalHeader
            title="Workbook"
            description="The workbook for this practicum. The PDF opens directly on this page, and you can download it too."
          />
        </Reveal>
        <Reveal className="practical-stack" delay={100}>
          <DocumentPanel
            items={items}
            failed={failed}
            selected={selected}
            onSelect={setSelectedId}
            legacyFolderUrl={LEGACY_FOLDER_URL}
          />
        </Reveal>
      </div>
    </section>
  );
}

export default Workbook;
