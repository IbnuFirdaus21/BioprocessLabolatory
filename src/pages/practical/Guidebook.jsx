import Reveal from "../../components/Reveal";
import PracticalHeader from "../../components/practical/PracticalHeader";
import DocumentPanel from "../../components/practical/DocumentPanel";
import { usePracticalNeed } from "../../hooks/usePracticalNeed";

// Sementara, hapus setelah semua PDF tersedia
const LEGACY_FOLDER_URL = "https://drive.google.com/drive/folders/19fFd7a_8MiaS6ZM6zOEWvAxe5vbQrT3A?usp=drive_link";

function Guidebook() {
  const { items, failed, selected, setSelectedId } = usePracticalNeed("guidebook");

  return (
    <section className="practical">
      <div className="practical-wrap">
        <Reveal>
          <PracticalHeader
            title="Guidebook"
            description="The guidebook for this practicum. The PDF opens directly on this page, and you can download it too."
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

export default Guidebook;
