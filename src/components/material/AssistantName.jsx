// Nama asisten sebagai link ke WhatsApp atau LINE
import { getContactLink } from "../../utils/getContactLink";

function AssistantName({ assistant }) {
  if (!assistant.name) return <span>To be announced</span>;
  const link = getContactLink(assistant);
  if (!link) return <span>{assistant.name}</span>;

  return (
    <a className="assistant-link" href={link} target="_blank" rel="noopener noreferrer">
      {assistant.name}
      <span className="assistant-channel">
        {assistant.contactType === "whatsapp" ? " (WhatsApp)" : " (LINE)"}
      </span>
    </a>
  );
}

export default AssistantName;
