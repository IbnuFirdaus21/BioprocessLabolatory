import { useCallback, useEffect, useState } from "react";
import CmsLayout from "../../components/admin/CmsLayout";
import Field from "../../components/admin/Field";
import AiStep from "../../components/admin/ai/AiStep";
import QuizDraft from "../../components/admin/ai/QuizDraft";
import { useCmsMaterials } from "../../hooks/useCmsMaterials";
import {
  ambilKontenAi, buatRingkasan, buatSoal, terbitkanRingkasan, terbitkanSoal,
} from "../../services/aiContentService";
import "../../components/admin/CmsPages.css";

function CmsAiAssistant() {
  const { materials } = useCmsMaterials();
  const [materialId, setMaterialId] = useState("");
  const [content, setContent] = useState({ summary: null, quiz: null });
  const [busy, setBusy] = useState("");

  const material = materials?.find((m) => m.id === (materialId || materials[0]?.id));

  const reload = useCallback(() => {
    if (material) ambilKontenAi(material.id).then(setContent);
  }, [material]);

  useEffect(() => {
    reload();
  }, [reload]);

  async function run(name, action) {
    setBusy(name);
    await action(material);
    await reload();
    setBusy("");
  }

  return (
    <CmsLayout>
      <div>
        <h1>AI Learning Assistant</h1>
        <p className="cms-muted">Generate the AI summary and practice quiz for a material, review the draft, then publish it.</p>
      </div>

      <section className="cms-card" aria-labelledby="choose-material">
        <div>
          <h2 id="choose-material">Choose material</h2>
          <p className="cms-muted">Use the dropdown to pick one of the {materials?.length ?? 10} materials.</p>
        </div>
        <Field id="ai-material" label="Material" required>
          <select id="ai-material" className="cms-input" value={material?.id ?? ""} onChange={(e) => setMaterialId(e.target.value)}>
            {materials?.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </Field>
      </section>

      {material && (
        <>
          <AiStep
            number={1}
            title="Summary"
            intro="Generated from the material video. Admin can regenerate until it is right."
            status={content.summary?.status}
            hasContent={Boolean(content.summary)}
            busy={busy === "summary"}
            generateLabel="Generate summary"
            publishLabel="Publish summary"
            onGenerate={() => run("summary", buatRingkasan)}
            onPublish={() => run("summary", terbitkanRingkasan)}
          >
            <p>{content.summary?.text}</p>
          </AiStep>

          <AiStep
            number={2}
            title="Practice quiz"
            intro="Multiple-choice questions with an answer key and short explanation."
            status={content.quiz?.status}
            hasContent={Boolean(content.quiz)}
            busy={busy === "quiz"}
            generateLabel="Generate quiz"
            publishLabel="Publish quiz"
            onGenerate={() => run("quiz", buatSoal)}
            onPublish={() => run("quiz", terbitkanSoal)}
          >
            {content.quiz && <QuizDraft questions={content.quiz.questions} />}
          </AiStep>
        </>
      )}
    </CmsLayout>
  );
}

export default CmsAiAssistant;
