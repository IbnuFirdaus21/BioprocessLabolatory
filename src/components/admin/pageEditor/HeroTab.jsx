import PhotoCard from "./PhotoCard";
import TextSectionForm from "./TextSectionForm";
import { ubahBagian } from "../../../services/pageContentService";

const FIELDS = [
  { key: "eyebrow", label: "Eyebrow", required: true },
  { key: "title", label: "Title", required: true },
  { key: "description", label: "Description", textarea: true, required: true },
  { key: "buttonLabel", label: "Button label", required: true },
];

function HeroTab({ page, onChanged }) {
  const change = (changes, label) => ubahBagian("hero", changes, label).then(onChanged);

  return (
    <>
      <PhotoCard
        title="Hero background"
        intro="Public side: the large photo behind the hero text on the homepage."
        currentLabel="Current background"
        currentUrl={page.hero.backgroundUrl}
        pickLabel="New background photo"
        saveLabel="Save background"
        removeLabel="Remove background"
        onSave={(file) => change({ backgroundUrl: URL.createObjectURL(file) }, "Updated the hero photo in Page Editor")}
        onRemove={() => change({ backgroundUrl: "" }, "Removed the hero photo in Page Editor")}
      />
      <TextSectionForm
        title="Hero text"
        intro="Public side: the heading, description and button in the hero section."
        fields={FIELDS}
        values={page.hero}
        saveLabel="Save hero text"
        onSave={(values) => change(values, "Updated the hero text in Page Editor")}
      />
    </>
  );
}

export default HeroTab;
