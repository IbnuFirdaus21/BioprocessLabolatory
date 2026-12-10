// Panel edit ringkasan atau kuis yang sudah dibuat
import { useState } from "react";
import Drawer from "../Drawer";
import Field from "../Field";
import QuizEditor from "./QuizEditor";
import { QUIZ_COUNTS } from "../../../data/aiQuizOptions";
import { buatKontenAi, hapusKontenAi, ubahKontenAi } from "../../../services/aiContentService";

function AiEditDrawer({ item, material, onSaved, onClose }) {
  const isQuiz = item.type === "quiz";
  const [status, setStatus] = useState(item.status);
  const [text, setText] = useState(item.text ?? "");
  const [questions, setQuestions] = useState(item.questions ?? []);
  const [count, setCount] = useState(item.questions?.length ?? 5);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  async function save() {
    const found = {};
    if (isQuiz) {
      questions.forEach((q) => {
        if (!q.question.trim() || q.options.some((o) => !o.text.trim())) found[q.id] = "Fill in the question and all four options.";
      });
      if (questions.length === 0) found.all = "Add at least one question.";
    } else if (!text.trim()) {
      found.text = "The summary cannot be empty.";
    }
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    await ubahKontenAi(item.id, { status, ...(isQuiz ? { questions } : { text: text.trim() }) });
    await onSaved();
    onClose();
  }

  async function regenerate() {
    if (!window.confirm("Generate again? Your current edits will be replaced by a new draft.")) return;
    setBusy(true);
    const fresh = await buatKontenAi({ material, type: item.type, count });
    setStatus("draft");
    if (isQuiz) setQuestions(fresh.questions);
    else setText(fresh.text);
    setErrors({});
    setBusy(false);
    await onSaved();
  }

  async function remove() {
    if (!window.confirm(`Delete this ${isQuiz ? "quiz" : "summary"}? This cannot be undone.`)) return;
    await hapusKontenAi(item.id);
    await onSaved();
    onClose();
  }

  return (
    <Drawer
      title={`${isQuiz ? "Practice quiz" : "Summary"}: ${item.materialName}`}
      subtitle="AI-generated draft, may contain mistakes. Review it before publishing."
      onClose={onClose}
      footer={
        <>
          <button type="button" className="cms-button is-danger" onClick={remove}>Delete</button>
          <span className="cms-spacer" />
          <button type="button" className="cms-button" onClick={onClose}>Cancel</button>
          <button type="button" className="cms-button is-primary" disabled={busy} onClick={save}>Save changes</button>
        </>
      }
    >
      <Field id="ai-status" label="Publish status">
        <select id="ai-status" className="cms-input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </Field>

      {isQuiz ? (
        <>
          <QuizEditor questions={questions} onChange={setQuestions} errors={errors} />
          {errors.all && <p className="cms-error" role="alert">{errors.all}</p>}
        </>
      ) : (
        <Field id="ai-text" label="Summary" required error={errors.text}>
          <textarea id="ai-text" className="cms-input" rows="10" aria-invalid={errors.text ? true : undefined} value={text} onChange={(e) => setText(e.target.value)} />
        </Field>
      )}

      <div className="cms-box">
        <strong>Generate again</strong>
        <p className="cms-muted">Replaces the content above with a new AI draft and sets it back to Draft.</p>
        <div className="cms-row">
          {isQuiz && (
            <select className="cms-input" style={{ width: "auto" }} aria-label="Number of questions" value={count} onChange={(e) => setCount(Number(e.target.value))}>
              {QUIZ_COUNTS.map((n) => <option key={n} value={n}>{n} questions</option>)}
            </select>
          )}
          <button type="button" className="cms-button" disabled={busy} onClick={regenerate}>{busy ? "Generating…" : "Generate again"}</button>
        </div>
      </div>
    </Drawer>
  );
}

export default AiEditDrawer;
