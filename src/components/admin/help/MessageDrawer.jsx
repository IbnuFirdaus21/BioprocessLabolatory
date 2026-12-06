import { useState } from "react";
import Drawer from "../Drawer";
import Field from "../Field";
import { kirimPesanBantuan } from "../../../services/helpService";
import { validateImage } from "../../../utils/validateUpload";

const TOPICS = ["Cannot publish a file", "Scores or points", "Account or login", "Something else"];

function MessageDrawer({ onClose }) {
  const [topic, setTopic] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function pick(e) {
    const picked = e.target.files[0] ?? null;
    e.target.value = "";
    const problem = picked ? await validateImage(picked) : "";
    setErrors((c) => ({ ...c, file: problem }));
    setFile(problem ? null : picked);
  }

  async function send() {
    const found = {};
    if (!topic) found.topic = "Select a topic.";
    if (!subject.trim()) found.subject = "Enter a subject.";
    if (!message.trim()) found.message = "Describe the problem.";
    if (errors.file) found.file = errors.file;
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setBusy(true);
    await kirimPesanBantuan({ topic, subject: subject.trim(), message: message.trim() });
    setSent(true);
  }

  return (
    <Drawer
      title="Send a message"
      subtitle="Describe the problem and the admin team will get back to you."
      onClose={onClose}
      footer={
        sent ? (
          <>
            <span className="cms-spacer" />
            <button type="button" className="cms-button is-primary" onClick={onClose}>Close</button>
          </>
        ) : (
          <>
            <span className="cms-spacer" />
            <button type="button" className="cms-button" onClick={onClose}>Cancel</button>
            <button type="button" className="cms-button is-primary" disabled={busy} onClick={send}>Send message</button>
          </>
        )
      }
    >
      {sent ? (
        <p className="cms-notice" role="status">Message sent (demo: nothing was actually delivered). The team replies within one working day.</p>
      ) : (
        <>
          <Field id="help-topic" label="Topic" required error={errors.topic}>
            <select id="help-topic" className="cms-input" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="">Select topic</option>
              {TOPICS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field id="help-subject" label="Subject" required error={errors.subject}>
            <input id="help-subject" className="cms-input" placeholder="e.g. I cannot publish a file" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </Field>
          <Field id="help-message" label="Message" required error={errors.message}>
            <textarea id="help-message" className="cms-input" rows="5" placeholder="Describe what happened and what you expected…" value={message} onChange={(e) => setMessage(e.target.value)} />
          </Field>
          <Field id="help-file" label="Attachment (optional)" error={errors.file}>
            <label className="cms-photo-picker">
              {file ? file.name : "Attach a screenshot (PNG / JPG, max 5 MB)"}
              <input id="help-file" type="file" accept="image/jpeg,image/png" onChange={pick} />
            </label>
          </Field>
        </>
      )}
    </Drawer>
  );
}

export default MessageDrawer;
