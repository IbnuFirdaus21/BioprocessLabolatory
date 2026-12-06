import { useCallback, useEffect, useState } from "react";
import PhotoCard from "./PhotoCard";
import TextSectionForm from "./TextSectionForm";
import AnnouncementForm from "./AnnouncementForm";
import AnnouncementList from "./AnnouncementList";
import { daftarPengumuman, ubahBagian } from "../../../services/pageContentService";

const FIELDS = [
  { key: "eyebrow", label: "Eyebrow", required: true },
  { key: "title", label: "Title", required: true },
  { key: "description", label: "Description", textarea: true, required: true },
  { key: "linkLabel", label: "Link label", required: true },
];

function AnnouncementTab({ page, onChanged }) {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const reload = useCallback(() => daftarPengumuman().then(setItems), []);
  useEffect(() => {
    reload();
  }, [reload]);

  const change = (changes, label) => ubahBagian("announcement", changes, label).then(onChanged);

  return (
    <>
      <TextSectionForm
        title="Section text"
        intro="Public side: the text next to the photo in the Recent achievements section."
        fields={FIELDS}
        values={page.announcement}
        saveLabel="Save section text"
        onSave={(values) => change(values, "Updated the announcement section text")}
      />
      <PhotoCard
        title="Photo"
        intro="Public side: the tilted photo shown beside the text."
        currentLabel="Current photo"
        currentUrl={page.announcement.photoUrl}
        pickLabel="Replace photo"
        saveLabel="Save photo"
        onSave={(file) => change({ photoUrl: URL.createObjectURL(file) }, "Updated the announcement photo")}
      />
      <AnnouncementForm
        key={`${editing?.id ?? "new"}-${formKey}`}
        editing={editing}
        onDone={() => { setEditing(null); setFormKey((k) => k + 1); reload(); }}
      />
      <AnnouncementList items={items} onEdit={setEditing} onChanged={reload} />
    </>
  );
}

export default AnnouncementTab;
