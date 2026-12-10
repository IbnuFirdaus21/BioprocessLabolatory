import { useState } from "react";
import CmsLayout from "../../components/admin/CmsLayout";
import AiItemTable from "../../components/admin/ai/AiItemTable";
import AiEditDrawer from "../../components/admin/ai/AiEditDrawer";
import GenerateDrawer from "../../components/admin/ai/GenerateDrawer";
import { AI_TYPES } from "../../data/aiQuizOptions";
import { useCmsAiItems } from "../../hooks/useCmsAiItems";
import { useCmsMaterials } from "../../hooks/useCmsMaterials";
import { matchName } from "../../utils/matchName";
import "../../components/admin/CmsPages.css";

function CmsAiAssistant() {
  const { items, reload } = useCmsAiItems();
  const { materials } = useCmsMaterials();
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");
  const [generating, setGenerating] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const shown = items?.filter((i) => (!type || i.type === type) && matchName(i.materialName, query));
  const editing = items?.find((i) => i.id === editingId);

  return (
    <CmsLayout>
      <div className="cms-heading">
        <div>
          <h1>AI Learning Assistant</h1>
          <p className="cms-muted">Summaries and practice quizzes generated for each material. Select one to review, edit or publish it.</p>
        </div>
        <button type="button" className="cms-button is-primary" disabled={!materials} onClick={() => setGenerating(true)}>+ Generate</button>
      </div>

      <div className="cms-tabs" role="group" aria-label="Type">
        {[["", "All"], ...AI_TYPES].map(([id, label]) => (
          <button key={id} type="button" className="cms-tab" aria-pressed={type === id} onClick={() => setType(id)}>{label}</button>
        ))}
      </div>
      <input type="search" className="cms-input" placeholder="Search material…" aria-label="Search material" value={query} onChange={(e) => setQuery(e.target.value)} />

      {!shown && <p className="cms-empty">Loading…</p>}
      {shown && <AiItemTable items={shown} onSelect={setEditingId} />}

      {generating && (
        <GenerateDrawer
          materials={materials}
          items={items ?? []}
          onClose={() => setGenerating(false)}
          onCreated={async (created) => {
            await reload();
            setGenerating(false);
            setEditingId(created.id);
          }}
        />
      )}
      {editing && (
        <AiEditDrawer
          key={`${editing.id}-${editing.updatedAt}`}
          item={editing}
          material={materials?.find((m) => m.id === editing.materialId)}
          onSaved={reload}
          onClose={() => setEditingId(null)}
        />
      )}
    </CmsLayout>
  );
}

export default CmsAiAssistant;
