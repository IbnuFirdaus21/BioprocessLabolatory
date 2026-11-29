import AssistantName from "./AssistantName";

function AssistantSidebar({ assistant, fileUrl }) {
  return (
    <aside className="study-panel study-sidebar">
      <p className="study-muted">Your assistant</p>
      <p className="study-assistant-name">
        <AssistantName assistant={assistant} />
      </p>
      {fileUrl && (
        <a className="btn-study" href={fileUrl}>
          Download PDF
        </a>
      )}
    </aside>
  );
}

export default AssistantSidebar;
