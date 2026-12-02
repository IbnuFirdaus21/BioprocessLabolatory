import { useState } from "react";
import CmsLayout from "../../components/admin/CmsLayout";
import FileFilters from "../../components/admin/FileFilters";
import FileTable from "../../components/admin/FileTable";
import EditDrawer from "../../components/admin/EditDrawer";
import UploadDrawer from "../../components/admin/UploadDrawer";
import { useCmsPracticalNeed } from "../../hooks/useCmsPracticalNeed";
import { itemName } from "../../utils/describeItem";
import { matchName } from "../../utils/matchName";

function CmsPracticalNeeds() {
  const { items, reload } = useCmsPracticalNeed();
  const [filters, setFilters] = useState({ category: "", query: "", batch: "", status: "" });
  const [selectedId, setSelectedId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const selected = items.find((item) => item.id === selectedId);

  const shown = items.filter(
    (item) =>
      (!filters.category || item.category === filters.category) &&
      // Item tanpa batch berlaku untuk semua batch
      (!filters.batch || item.batch === null || item.batch === Number(filters.batch)) &&
      (!filters.status || item.status === filters.status) &&
      matchName(itemName(item), filters.query)
  );

  return (
    <CmsLayout>
      <div className="cms-heading">
        <div>
          <h1>Practical Needs</h1>
          <p className="cms-muted">
            Files shown on the student Practical Needs pages. Select a file to preview and edit it.
          </p>
        </div>
        <button type="button" className="cms-button is-primary" onClick={() => setUploading(true)}>
          Upload file
        </button>
      </div>

      <FileFilters filters={filters} onChange={setFilters} />
      <FileTable items={shown} onSelect={setSelectedId} />

      {selected && (
        <EditDrawer
          key={selected.id}
          item={selected}
          items={items}
          onChanged={reload}
          onClose={() => setSelectedId(null)}
        />
      )}
      {uploading && <UploadDrawer items={items} onChanged={reload} onClose={() => setUploading(false)} />}
    </CmsLayout>
  );
}

export default CmsPracticalNeeds;
